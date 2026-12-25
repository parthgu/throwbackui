import type { Locator } from "@playwright/test";

/**
 * Contrast measured from rendered pixels, because gradients and see-through layers
 * can't be read from CSS. Returns the worst case.
 */

/** Text against every pixel behind it. */
export async function textContrast(target: Locator) {
  const page = target.page();
  await target.scrollIntoViewIfNeeded();
  const { box, color, opacity } = await target.evaluate(async (el) => {
    await Promise.all(el.getAnimations().map((animation) => animation.finished));
    const range = document.createRange();
    range.selectNodeContents(el);
    const isInput = el instanceof HTMLInputElement;
    const { x, y, width, height } = (isInput ? el : range).getBoundingClientRect();
    const styles = getComputedStyle(el, isInput && !el.value ? "::placeholder" : undefined);
    const inset = isInput ? 6 : 0;
    let opacity = 1;
    for (let at: Element | null = el; at; at = at.parentElement) {
      opacity *= Number(getComputedStyle(at).opacity);
    }
    return {
      box: { x: x + inset, y: y + inset, width: width - inset * 2, height: height - inset * 2 },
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

/** The left border, as drawn, against what is just inside and just outside it. */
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
              ...pixels.map((edge) => Math.min(contrast(edge, pixels[0]!), contrast(edge, pixels.at(-1)!))),
            );
      return Math.round(ratio * 100) / 100;
    },
    { png: shot.toString("base64"), options },
  );
}
