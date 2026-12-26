import { expect, test, type Page } from "../test";

const heights = (page: Page) =>
  page.locator("[data-slot=voice-wave] > span").evaluateAll((bars) => bars.map((bar) => bar.getBoundingClientRect().height));

test("follows the microphone and stops with it", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "WebKit has no sound in a test");
  // A tone instead of a microphone, which a test doesn't have.
  await page.addInitScript(() => {
    navigator.mediaDevices.getUserMedia = async () => {
      const context = new AudioContext();
      const tone = context.createOscillator();
      const { stream } = tone.connect(context.createMediaStreamDestination()) as MediaStreamAudioDestinationNode;
      tone.frequency.value = 220;
      tone.start();
      Object.assign(window, { stream, tone });
      return stream;
    };
  });
  await page.goto("/preview/voice-wave/microphone");
  expect(Math.max(...(await heights(page)))).toBe(8);
  await page.getByRole("button", { name: "Start talking" }).click();
  await expect(page.getByRole("status")).toHaveText("Listening");
  // Firefox can't play the tone on a computer without a sound device, such as the ones on GitHub.
  const plays = await page.evaluate(async () => {
    const { context } = (window as unknown as { tone: OscillatorNode }).tone;
    for (let i = 0; i < 30 && !context.currentTime; i++) await new Promise((resolve) => setTimeout(resolve, 100));
    return context.currentTime > 0;
  });
  test.skip(browserName === "firefox" && !plays, "This computer has no sound device");
  // The tone is low, so the bars in the middle are higher than the ones at the ends.
  await expect.poll(async () => Math.max(...(await heights(page)).slice(8, 13))).toBeGreaterThan(30);
  expect((await heights(page))[0]).toBeLessThan(20);

  await page.getByRole("button", { name: "Stop" }).click();
  await expect.poll(async () => Math.max(...(await heights(page)))).toBe(8);
  expect(await page.evaluate(() => (window as unknown as { stream: MediaStream }).stream.getTracks()[0]!.readyState)).toBe("ended");
});

test("says so when the microphone is blocked", async ({ page }) => {
  await page.addInitScript(() => {
    navigator.mediaDevices.getUserMedia = () => Promise.reject(new DOMException("", "NotAllowedError"));
  });
  await page.goto("/preview/voice-wave/microphone");
  await page.getByRole("button", { name: "Start talking" }).click();
  await expect(page.getByRole("status")).toContainText("The microphone is blocked");
});

test("moves by itself, but not with reduced motion", async ({ page }) => {
  await page.goto("/preview/voice-wave/basic");
  const before = await heights(page);
  await expect.poll(async () => String(await heights(page)) !== String(before)).toBe(true);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const still = await heights(page);
  expect(Math.max(...still)).toBeGreaterThan(40);
  await page.waitForTimeout(300);
  expect(await heights(page)).toEqual(still);
});
