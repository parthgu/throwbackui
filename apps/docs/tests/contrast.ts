import type { Locator, Page } from "@playwright/test";

/**
 * Contrast measured from rendered pixels, because gradients and see-through layers
 * can't be read from CSS. Returns the worst case.
 */

declare global {
  interface Window {
    aroundLetters: (el: Element, text: string) => [above: number, below: number];
  }
}

/**
 * Adds a function to the page that measures the empty space above and below the letters. A line of
 * text is taller than what is written on it, and what shows there is not behind any letter. It
 * leaves a margin of 1 px.
 */
function aroundLetters() {
  window.aroundLetters = (el, text) => {
    const context = document.createElement("canvas").getContext("2d")!;
    const { fontStyle, fontWeight, fontSize, fontFamily } = getComputedStyle(el);
    context.font = `${fontStyle} ${fontWeight} ${fontSize} ${fontFamily}`;
    const size = context.measureText(text);
    return [
      Math.max(0, size.fontBoundingBoxAscent - size.actualBoundingBoxAscent - 1),
      Math.max(0, size.fontBoundingBoxDescent - size.actualBoundingBoxDescent - 1),
    ];
  };
}

/** Text against every pixel behind it. */
export async function textContrast(target: Locator) {
  const page = target.page();
  await target.scrollIntoViewIfNeeded();
  await page.evaluate(aroundLetters);
  const { box, color, opacity } = await target.evaluate(async (el) => {
    await Promise.all(el.getAnimations().map((animation) => animation.finished));
    const range = document.createRange();
    range.selectNodeContents(el);
    const isInput = el instanceof HTMLInputElement;
    const { x, y, width, height } = (isInput ? el : range).getBoundingClientRect();
    const [above, below] = isInput ? [0, 0] : window.aroundLetters(el, range.toString());
    const styles = getComputedStyle(el, isInput && !el.value ? "::placeholder" : undefined);
    const inset = isInput ? 6 : 0;
    let opacity = 1;
    for (let at: Element | null = el; at; at = at.parentElement) {
      opacity *= Number(getComputedStyle(at).opacity);
    }
    return {
      box: {
        x: x + inset,
        y: y + inset + above,
        width: width - inset * 2,
        height: height - inset * 2 - above - below,
      },
      color: styles.color,
      opacity,
    };
  });
  const hide = await page.addStyleTag({
    content: "*, *::placeholder { color: transparent !important; transition: none !important }",
  });
  const shot = await page.screenshot({ clip: box, animations: "disabled" });
  await hide.evaluate((el) => (el as Element).remove());
  return measure(target, shot, { kind: "text", color, opacity });
}

/**
 * Every piece of text on the page that is below 4.5:1, against the pixels behind it. Leaves out
 * anything turned off, which has no minimum, and anything cut off or hidden.
 */
export async function lowTextContrast(page: Page) {
  await page.evaluate(aroundLetters);
  const targets = await page.evaluate(async () => {
    // A spinner never finishes, so there is no point in waiting for it.
    const ending = document
      .getAnimations()
      .filter((animation) => animation.effect?.getComputedTiming().endTime !== Infinity);
    await Promise.all(ending.map((animation) => animation.finished));
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const context = canvas.getContext("2d", { willReadFrequently: true })!;
    const targets: { name: string; box: [number, number, number, number]; color: number[] }[] = [];
    const scrollerOf = (el: Element) => {
      for (let at = el.parentElement; at && at !== document.body; at = at.parentElement) {
        const { overflowX, overflowY } = getComputedStyle(at);
        if (/auto|scroll/.test(overflowX + overflowY)) return at;
      }
    };

    for (const el of document.querySelectorAll<HTMLElement>("main *, [data-base-ui-portal] *")) {
      const field = el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement;
      const texts = [...el.childNodes].filter((node) => node.nodeType === 3 && node.textContent?.trim());
      if (field ? !(el.value || el.placeholder) : !texts.length) continue;
      if (field && ["checkbox", "radio", "range", "hidden", "file"].includes(el.type)) continue;
      if (el.closest(":disabled, [aria-disabled=true], [data-disabled]")) continue;
      if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
      // Text only for screen readers sits in a box of 1 by 1 px.
      if (el.offsetWidth === 1 && el.offsetHeight === 1) continue;

      const range = document.createRange();
      if (texts.length) {
        range.setStartBefore(texts[0]!);
        range.setEndAfter(texts.at(-1)!);
      }
      const { x, y, height, right } = (field ? el : range).getBoundingClientRect();
      // Text that ends in an ellipsis is longer than its box. What is past the end is not behind it.
      const cut = getComputedStyle(el).overflowX === "hidden" ? el.getBoundingClientRect().right : right;
      const width = Math.min(right, cut) - x;
      const inset = field ? 6 : 0;
      if (width < 3 || height < 3) continue;
      // Only there for screen readers
      if (el.offsetWidth <= 1) continue;
      // Scrolled or clipped out of view
      const top = document.elementFromPoint(x + width / 2, y + height / 2);
      if (!top || !(el.contains(top) || top.contains(el))) continue;
      // Only there for screen readers
      if (el.offsetWidth <= 1) continue;
      // Partly under an open menu, so some of the pixels are not behind the text
      const portal = "[data-base-ui-portal]";
      const corners = [document.elementFromPoint(x + 1, y + 1), document.elementFromPoint(x + width - 1, y + height - 1)];
      if (!el.closest(portal) && corners.some((corner) => corner?.closest(portal))) continue;
      // Partly scrolled out of its box, so some of the pixels are not behind the text
      const scroller = scrollerOf(el);
      if (scroller) {
        const box = scroller.getBoundingClientRect();
        if (x < box.x || x + width > box.right || y < box.y || y + height > box.bottom) continue;
      }

      let opacity = 1;
      for (let at: Element | null = el; at; at = at.parentElement) {
        opacity *= Number(getComputedStyle(at).opacity);
      }
      context.clearRect(0, 0, 1, 1);
      context.fillStyle = getComputedStyle(el, field && !el.value ? "::placeholder" : undefined).color;
      context.fillRect(0, 0, 1, 1);
      const [r = 0, g = 0, b = 0, a = 0] = context.getImageData(0, 0, 1, 1).data;
      const [above, below] = field ? [0, 0] : window.aroundLetters(el, range.toString());
      const words = (field ? el.value || el.placeholder : range.toString()).trim().slice(0, 40);
      targets.push({
        name: `${el.tagName.toLowerCase()} "${words}"`,
        box: [x + inset, y + inset + above, width - inset * 2, height - inset * 2 - above - below],
        color: [r, g, b, (a / 255) * opacity],
      });
    }
    return targets;
  });

  const hide = await page.addStyleTag({
    // The handle that resizes a textarea is not text.
    content:
      "*, *::placeholder { color: transparent !important; transition: none !important; resize: none !important }",
  });
  const shot = await page.screenshot({ animations: "disabled", scale: "css" });
  await hide.evaluate((el) => (el as Element).remove());

  return page.evaluate(
    async ({ png, targets }) => {
      const image = new Image();
      image.src = `data:image/png;base64,${png}`;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;
      const context = canvas.getContext("2d", { willReadFrequently: true })!;
      context.drawImage(image, 0, 0);
      const luminance = (color: number[]) => {
        const [r = 0, g = 0, b = 0] = color.map((v) => {
          const c = v / 255;
          return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };

      const low: string[] = [];
      for (const { name, box, color } of targets) {
        const { data } = context.getImageData(...box);
        const [r = 0, g = 0, b = 0, alpha = 0] = color;
        let worst = 21;
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] === 0) continue; // Outside the picture
          const back = [data[i]!, data[i + 1]!, data[i + 2]!];
          const front = [r, g, b].map((v, at) => v * alpha + back[at]! * (1 - alpha));
          const [one, two] = [luminance(front), luminance(back)];
          worst = Math.min(worst, (Math.max(one, two) + 0.05) / (Math.min(one, two) + 0.05));
        }
        if (worst < 4.5) low.push(`${name}: ${worst.toFixed(2)}`);
      }
      return low;
    },
    { png: shot.toString("base64"), targets },
  );
}

/**
 * The left border, as drawn, against what is just inside and just outside it. A filled shape that
 * stands out from the page by itself doesn't need the border, so the higher of the two counts.
 */
export async function edgeContrast(target: Locator) {
  await target.scrollIntoViewIfNeeded();
  const box = await target.boundingBox();
  if (!box) throw new Error("Not visible");
  const clip = { x: Math.floor(box.x) - 3, y: box.y + box.height / 2, width: 8, height: 1 };
  const shot = await target.page().screenshot({ clip, animations: "disabled" });
  return measure(target, shot, { kind: "edge" });
}

type Kind = { kind: "text"; color: string; opacity: number } | { kind: "edge" };

function measure(target: Locator, shot: Buffer, options: Kind) {
  return target.evaluate(
    async (_, { png, options }) => {
      const image = new Image();
      image.src = `data:image/png;base64,${png}`;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;
      const context = canvas.getContext("2d", { willReadFrequently: true })!;

      type Color = [number, number, number];
      const luminance = (color: Color) => {
        const [x, y, z] = color.map((v) => {
          const c = v / 255;
          return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        }) as Color;
        return 0.2126 * x + 0.7152 * y + 0.0722 * z;
      };
      const contrast = (one: Color, two: Color) => {
        const [a, b] = [luminance(one), luminance(two)];
        return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      };

      let front: Color = [0, 0, 0];
      let alpha = 1;
      if (options.kind === "text") {
        context.fillStyle = options.color;
        context.fillRect(0, 0, 1, 1);
        const [r = 0, g = 0, b = 0, a = 0] = context.getImageData(0, 0, 1, 1).data;
        front = [r, g, b];
        alpha = (a / 255) * options.opacity;
        context.clearRect(0, 0, 1, 1);
      }

      context.drawImage(image, 0, 0);
      const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
      const pixels: Color[] = [];
      for (let i = 0; i < data.length; i += 4) pixels.push([data[i]!, data[i + 1]!, data[i + 2]!]);

      const ratio =
        options.kind === "text"
          ? Math.min(
              ...pixels.map((back) =>
                contrast(front.map((v, i) => v * alpha + back[i]! * (1 - alpha)) as Color, back),
              ),
            )
          : // The edge is the pixel that stands out most from both sides.
            Math.max(
              contrast(pixels[0]!, pixels.at(-1)!),
              ...pixels.map((edge) => Math.min(contrast(edge, pixels[0]!), contrast(edge, pixels.at(-1)!))),
            );
      return Math.round(ratio * 100) / 100;
    },
    { png: shot.toString("base64"), options },
  );
}
