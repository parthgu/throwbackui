import type { Locator } from "@playwright/test";

/**
 * Contrast measured from rendered pixels, because gradients and see-through layers
 * can't be read from CSS. Returns the worst case.
 */

/** Text against every pixel behind it. */
export async function textContrast(target: Locator) {
  const page = target.page();
  await target.scrollIntoViewIfNeeded();
  const { box, color } = await target.evaluate((el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    const isInput = el instanceof HTMLInputElement;
    const { x, y, width, height } = (isInput ? el : range).getBoundingClientRect();
    const styles = getComputedStyle(el, isInput && !el.value ? "::placeholder" : undefined);
    const inset = isInput ? 6 : 0;
    return {
      box: { x: x + inset, y: y + inset, width: width - inset * 2, height: height - inset * 2 },
      color: styles.color,
    };
  });
  const hide = await page.addStyleTag({
    content: "*, *::placeholder { color: transparent !important; transition: none !important }",
  });
  const shot = await page.screenshot({ clip: box, animations: "disabled" });
  await hide.evaluate((el) => (el as Element).remove());
  return worst(target, shot.toString("base64"), color);
}

/** The left border against the pixels just inside and just outside it. */
export async function edgeContrast(target: Locator) {
  await target.scrollIntoViewIfNeeded();
  const box = await target.boundingBox();
  if (!box) throw new Error("Not visible");
  const color = await target.evaluate((el) => getComputedStyle(el).borderLeftColor);
  const y = box.y + box.height / 2;
  const ratios = await Promise.all(
    [box.x - 3, box.x + 3].map(async (x) => {
      const shot = await target.page().screenshot({ clip: { x, y, width: 1, height: 1 } });
      return worst(target, shot.toString("base64"), color);
    }),
  );
  return Math.min(...ratios);
}

function worst(target: Locator, png: string, color: string) {
  return target.evaluate(
    async (_, { png, color }) => {
      const image = new Image();
      image.src = `data:image/png;base64,${png}`;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;
      const context = canvas.getContext("2d", { willReadFrequently: true })!;

      const luminance = (r: number, g: number, b: number) => {
        const [x, y, z] = [r, g, b].map((v) => {
          const c = v / 255;
          return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        }) as [number, number, number];
        return 0.2126 * x + 0.7152 * y + 0.0722 * z;
      };

      context.fillStyle = color;
      context.fillRect(0, 0, 1, 1);
      const [r = 0, g = 0, b = 0] = context.getImageData(0, 0, 1, 1).data;
      const front = luminance(r, g, b);

      context.drawImage(image, 0, 0);
      const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
      let lowest = Infinity;
      for (let i = 0; i < data.length; i += 4) {
        const back = luminance(data[i]!, data[i + 1]!, data[i + 2]!);
        const ratio = (Math.max(front, back) + 0.05) / (Math.min(front, back) + 0.05);
        lowest = Math.min(lowest, ratio);
      }
      return Math.round(lowest * 100) / 100;
    },
    { png, color },
  );
}
