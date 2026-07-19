// Generates printable QR files for the deployed site:
//   node scripts/generate-qr.mjs https://your-live-url.vercel.app
// Falls back to NEXT_PUBLIC_SITE_URL. Outputs qr.png + qr.svg in /public.
import QRCode from "qrcode";
import { writeFile } from "node:fs/promises";

const url = process.argv[2] ?? process.env.NEXT_PUBLIC_SITE_URL;
if (!url) {
  console.error(
    "Usage: node scripts/generate-qr.mjs <live-url> (or set NEXT_PUBLIC_SITE_URL)",
  );
  process.exit(1);
}

const opts = {
  errorCorrectionLevel: "M",
  margin: 4,
  color: { dark: "#07080c", light: "#e8eaf0" },
};

await QRCode.toFile("public/qr.png", url, { ...opts, width: 1024 });
const svg = await QRCode.toString(url, { ...opts, type: "svg" });
await writeFile("public/qr.svg", svg);
console.log(`QR for ${url} written to public/qr.png and public/qr.svg`);
