import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import nextFontGoogle from "next/dist/compiled/@next/font/dist/google/loader.js";

const cases = [
  { url: "https://fonts.gstatic.com/s/font.woff2", format: "woff2", extension: "woff2" },
  {
    url: "https://fonts.gstatic.com/l/font?kit=a=b&skey=c&v=v1",
    format: "woff2",
    extension: "woff2",
  },
  {
    url: "https://fonts.gstatic.com/s/font.ttf?v=1#font",
    format: "woff2",
    extension: "ttf",
  },
  { url: "https://fonts.gstatic.com/l/truetype", format: "truetype", extension: "ttf" },
  { url: "https://fonts.gstatic.com/l/fallback", format: "", extension: "woff2" },
];
const css = cases
  .map(
    ({ url, format }) => `/* latin */
@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 400;
  src: url(${url}) ${format ? `format('${format}')` : ""};
}`,
  )
  .join("\n");
const directory = mkdtempSync(join(tmpdir(), "font-loader-check-"));
const mockPath = join(directory, "responses.json");
const previousMock = process.env.NEXT_FONT_GOOGLE_MOCKED_RESPONSES;
writeFileSync(
  mockPath,
  JSON.stringify({ "https://fonts.googleapis.com/css2?family=Inter:wght@400&display=swap": css }),
);

try {
  process.env.NEXT_FONT_GOOGLE_MOCKED_RESPONSES = mockPath;
  const emitted = [];
  const result = await nextFontGoogle.default({
    functionName: "Inter",
    data: [{ weight: "400", subsets: ["latin"], adjustFontFallback: false }],
    isDev: false,
    isServer: true,
    emitFontFile(buffer, extension, preload) {
      const path = `/_next/static/media/font-${emitted.length}.${extension}`;
      emitted.push({ source: buffer.toString(), extension, preload, path });
      return path;
    },
  });

  assert.equal(emitted.length, cases.length);
  for (const [index, font] of emitted.entries()) {
    assert.equal(font.source, cases[index].url);
    assert.equal(font.extension, cases[index].extension);
    assert.equal(font.preload, true);
    assert.ok(result.css.includes(`url(${font.path})`));
  }
  assert.ok(!result.css.includes("fonts.gstatic.com"), "All font URLs must be self-hosted");
  console.log(`Google Fonts loader: ${cases.length} offline compatibility checks passed.`);
} finally {
  if (previousMock === undefined) delete process.env.NEXT_FONT_GOOGLE_MOCKED_RESPONSES;
  else process.env.NEXT_FONT_GOOGLE_MOCKED_RESPONSES = previousMock;
  rmSync(directory, { recursive: true, force: true });
}
