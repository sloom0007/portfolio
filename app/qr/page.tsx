import QRCode from "qrcode";

export const metadata = {
  title: "QR — Belacel Islem",
  robots: { index: false },
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/**
 * Print-ready QR page. The code deep-links to the deployed site
 * (NEXT_PUBLIC_SITE_URL — set it in Vercel before sharing this).
 *
 * Modules are intentionally dark-on-light inside a framed light panel:
 * inverted (light-on-dark) QR codes fail on a meaningful share of phone
 * scanners, and this QR is destined for business cards and resumes.
 * The dark, wireframe-framed page around it carries the site's language.
 */
export default async function QRPage() {
  const svg = await QRCode.toString(SITE_URL, {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 2,
    color: { dark: "#07080c", light: "#e8eaf0" },
  });
  const png = await QRCode.toDataURL(SITE_URL, {
    errorCorrectionLevel: "M",
    margin: 2,
    width: 1024,
    color: { dark: "#07080c", light: "#e8eaf0" },
  });
  const svgDataUrl = `data:image/svg+xml;base64,${Buffer.from(svg).toString(
    "base64",
  )}`;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 px-6">
      <p className="font-mono text-xs uppercase tracking-[0.5em] text-neutral-400">
        Belacel Islem
      </p>

      <div className="rounded-2xl border border-sky-300/25 p-3">
        <div className="rounded-xl border border-white/10 p-3">
          <div
            className="w-64 overflow-hidden rounded-lg sm:w-72 [&>svg]:block [&>svg]:h-auto [&>svg]:w-full"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        </div>
      </div>

      <a
        href={SITE_URL}
        className="max-w-full break-all text-center font-mono text-sm text-sky-300 underline decoration-sky-300/40 underline-offset-4 transition-colors hover:text-sky-200"
      >
        {SITE_URL}
      </a>

      <div className="flex gap-4">
        <a
          href={png}
          download="belacel-islem-portfolio-qr.png"
          className="rounded-full border border-white/15 bg-white/5 px-5 py-2 font-mono text-xs uppercase tracking-[0.25em] text-neutral-200 transition-colors hover:border-sky-300/40 hover:text-sky-200"
        >
          Download PNG
        </a>
        <a
          href={svgDataUrl}
          download="belacel-islem-portfolio-qr.svg"
          className="rounded-full border border-white/15 bg-white/5 px-5 py-2 font-mono text-xs uppercase tracking-[0.25em] text-neutral-200 transition-colors hover:border-sky-300/40 hover:text-sky-200"
        >
          Download SVG
        </a>
      </div>
    </main>
  );
}
