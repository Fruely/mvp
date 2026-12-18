import Link from "next/link";
import { FREULY_APP_STORE_URL, FREULY_DOWNLOAD_URL, FREULY_GOOGLE_PLAY_URL } from "@/lib/mobileApp";

function Glyph({ src, className }: { src: string; className: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" className={className} />
  );
}

export function AppStoreLink({ label, size = "regular" }: { label: string; size?: "regular" | "home" }) {
  const sizing =
    size === "home" ? "h-[35px] rounded-lg px-[13px] xl:h-10 xl:px-[14px]" : "h-12 rounded-xl px-[18px]";
  return (
    <a
      href={FREULY_APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex shrink-0 items-center justify-center gap-2 bg-[#107b80] text-[15px] font-semibold leading-[21px] text-white transition hover:bg-[#0d686c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#107b80] ${sizing}`}
    >
      <Glyph src="/mobile-app/icons/apple.svg" className="size-[19px]" />
      {label}
    </a>
  );
}

export function HowLink({
  href,
  label,
  size = "regular",
}: {
  href: string;
  label: string;
  size?: "regular" | "home";
}) {
  const sizing =
    size === "home" ? "h-[35px] rounded-lg px-[13px] xl:h-10 xl:px-[14px]" : "h-12 rounded-xl px-[18px]";
  const className = `inline-flex shrink-0 items-center justify-center border border-[#107b80] bg-white text-[15px] font-semibold leading-[21px] text-[#107b80] transition hover:bg-[#eaf6f5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#107b80] ${sizing}`;
  if (href.startsWith("#")) {
    return (
      <a href={href} className={className}>
        {label}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}

export function DownloadQr({ alt }: { alt: string }) {
  return (
    <a href={FREULY_DOWNLOAD_URL} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#107b80]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/mobile-app/icons/qr-universal.svg" alt={alt} width={74} height={74} className="size-[74px]" />
    </a>
  );
}

export function GooglePlayLink({ label, compact = false }: { label: string; compact?: boolean }) {
  return (
    <a href={FREULY_GOOGLE_PLAY_URL} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-[7px] font-medium text-[#6b6b6b] hover:text-[#107b80] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#107b80] ${compact ? "text-[12px] leading-[17px]" : "text-[14px] leading-5"}`}>
      <Glyph src="/mobile-app/icons/play.svg" className="size-4" />
      <span>{label}</span>
    </a>
  );
}

export function InstallRow({ alt, caption, play }: { alt: string; caption: string; play: string }) {
  return (
    <div className="flex items-center gap-[9px] lg:gap-3">
      <DownloadQr alt={alt} />
      <div className="flex flex-col gap-0.5 lg:gap-[3px]">
        <p className="text-[12px] font-semibold leading-[17px] text-[#1e1e1e] lg:text-[13px] lg:leading-[19px]">{caption}</p>
        <GooglePlayLink label={play} />
      </div>
    </div>
  );
}
