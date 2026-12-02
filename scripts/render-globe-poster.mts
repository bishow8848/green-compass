/**
 * Renders the stills of the home hero's globe that show until the 3D one has
 * loaded (public/images/home/globe-*). Run it again whenever the globe's look
 * at rest changes (components/home/globe-scene.ts, the texture, the brand
 * colours): npx tsx scripts/render-globe-poster.mts
 *
 * Needs Google Chrome (Playwright drives it).
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";
import { build } from "esbuild";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "public/images/home");
const TEXTURE = path.join(OUT, "earth-2048.webp");
/** Drawn large and scaled down, which smooths the edges better than WebGL does. */
const RENDER_SIZE = 2560;
const WIDTHS = [480, 640, 960, 1280];

async function main() {
  const { outputFiles } = await build({
    stdin: {
      contents: `
        import { Scene, Texture, WebGLRenderer } from "three";
        import { buildGlobe, makeCamera } from "./components/home/globe-scene";
        window.renderGlobe = async (url, size) => {
          const blob = await (await fetch(url)).blob();
          const bitmap = await createImageBitmap(blob, { imageOrientation: "flipY", premultiplyAlpha: "none", colorSpaceConversion: "none" });
          const texture = new Texture(bitmap);
          texture.flipY = false;
          texture.anisotropy = 16;
          texture.needsUpdate = true;
          const canvas = document.createElement("canvas");
          const rend = new WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
          rend.setPixelRatio(1);
          rend.setSize(size, size, false);
          const scene = new Scene();
          scene.add(buildGlobe(texture).group);
          const cam = makeCamera();
          cam.lookAt(0, 0, 0);
          rend.render(scene, cam);
          return canvas.toDataURL("image/png");
        };
      `,
      resolveDir: ROOT,
      loader: "ts",
    },
    bundle: true,
    write: false,
    format: "iife",
    define: { "process.env.NEXT_PUBLIC_MAPBOX_TOKEN": '""' },
  });

  const browser = await chromium.launch({ channel: "chrome", args: ["--enable-unsafe-swiftshader"] });
  const page = await browser.newPage();
  await page.addScriptTag({ content: outputFiles[0].text });
  const texture = `data:image/webp;base64,${(await readFile(TEXTURE)).toString("base64")}`;
  const dataUrl = await page.evaluate(
    ([url, size]) =>
      (window as unknown as { renderGlobe: (u: string, s: number) => Promise<string> }).renderGlobe(url, size),
    [texture, RENDER_SIZE] as const
  );
  await browser.close();

  const png = Buffer.from(dataUrl.split(",")[1], "base64");
  for (const width of WIDTHS) {
    const still = sharp(png).resize(width, width, { kernel: "lanczos3" });
    const encoded = {
      avif: await still.clone().avif({ quality: 48, effort: 9 }).toBuffer(),
      webp: await still.clone().webp({ quality: 72, alphaQuality: 85, effort: 6 }).toBuffer(),
    };
    for (const [format, buffer] of Object.entries(encoded)) {
      const file = path.join(OUT, `globe-${width}.${format}`);
      await writeFile(file, buffer);
      console.log(`${path.relative(ROOT, file)}  ${(buffer.length / 1024).toFixed(1)} KB`);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
