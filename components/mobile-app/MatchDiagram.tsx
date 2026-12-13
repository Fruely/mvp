import type { Dictionary } from "@/lib/i18n";
import { t } from "@/lib/i18n";

function Glyph({ src, className }: { src: string; className: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" className={className} />
  );
}

export default function MatchDiagram({
  tone,
  dict,
  variant = "landing",
}: {
  tone: "light" | "dark";
  dict: Dictionary;
  variant?: "landing" | "home";
}) {
  if (variant === "home") return <HomeMatchDiagram dict={dict} />;
  const dark = tone === "dark";
  return (
    <div
      className={[
        "relative w-full max-w-[350px] overflow-hidden rounded-2xl lg:w-[570px] lg:max-w-[48%] lg:shrink-0 lg:rounded-[18px]",
        dark ? "bg-[#0d2b2a]" : "border border-[#e6e4df] bg-[#eaf6f5]",
      ].join(" ")}
    >
      <div className="relative aspect-[350/232] w-full lg:aspect-[570/440]">
        <Glyph
          src={dark ? "/mobile-app/icons/orbit-dark-mobile.svg" : "/mobile-app/icons/orbit-light-mobile.svg"}
          className="absolute inset-0 h-full w-full lg:hidden"
        />
        <Glyph
          src={dark ? "/mobile-app/icons/orbit-dark.svg" : "/mobile-app/icons/orbit-light.svg"}
          className="absolute inset-0 hidden h-full w-full lg:block"
        />
        <p
          className={[
            "absolute left-[4.3%] top-[6%] text-[12px] font-bold uppercase leading-[17px] tracking-[0.08em] lg:left-[4.2%] lg:top-[5.7%]",
            dark ? "text-[#7edfd4]" : "text-[#107b80]",
          ].join(" ")}
        >
          {t(dict, "mobileApp.diagram.label")}
        </p>
        <div className="absolute left-[42.9%] top-[41.8%] size-[13.7%] bg-white lg:left-[43.5%] lg:top-[41.6%] lg:size-[12.6%]">
          <Glyph src="/mobile-app/icons/mark-f.svg" className="absolute left-[27%] top-[16.8%] h-[66%] w-[46%]" />
        </div>
        <div className="absolute left-[12.9%] top-[18.5%] lg:left-[12.8%] lg:top-[23.9%]">
          <RoleCard kind="ask" label={t(dict, "mobileApp.diagram.ask")} example={t(dict, "mobileApp.diagram.askExample")} />
        </div>
        <div className="absolute left-[34.3%] top-[64.7%] max-w-[62%] lg:left-[32.8%] lg:top-[64.8%] lg:max-w-none">
          <RoleCard kind="offer" label={t(dict, "mobileApp.diagram.offer")} example={t(dict, "mobileApp.diagram.offerExample")} />
        </div>
        <Glyph
          src="/brand/freuly-grasshopper.svg"
          className="absolute bottom-[7.8%] left-[8.3%] w-[20%] lg:bottom-[6.4%] lg:left-[9.5%] lg:w-[15.8%]"
        />
      </div>
    </div>
  );
}

function HomeMatchDiagram({ dict }: { dict: Dictionary }) {
  return (
    <div className="relative h-[162px] w-[350px] max-w-full shrink-0 overflow-hidden rounded-2xl border border-[#e6e4df] bg-[#eaf6f5] xl:h-[355px] xl:w-[570px] xl:rounded-[18px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/mobile-app/icons/orbit-light-mobile.svg"
        alt=""
        className="absolute left-[-1px] top-[-31px] h-[232px] w-[350px] max-w-none xl:hidden"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/mobile-app/icons/orbit-light.svg"
        alt=""
        className="absolute left-[-1px] top-[-43.5px] hidden h-[440px] w-[570px] max-w-none xl:block"
      />
      <p className="absolute left-[15px] top-[5px] text-[12px] font-bold uppercase leading-[17px] tracking-[0.96px] text-[#107b80] xl:left-[23px] xl:top-4">
        {t(dict, "mobileApp.diagram.label")}
      </p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/freuly-grasshopper-mark.svg"
        alt=""
        className="absolute left-[145.75px] top-[62.1px] size-[57.5px] xl:left-[218.09px] xl:top-[110.89px] xl:size-[134.17px]"
      />
      <div className="absolute left-5 top-7 xl:left-[73px] xl:top-[68px]">
        <HomeRoleCard kind="ask" label={t(dict, "mobileApp.diagram.ask")} example={t(dict, "mobileApp.diagram.askExample")} />
      </div>
      <div className="absolute left-[84px] top-[109px] xl:left-[187px] xl:top-[234px]">
        <HomeRoleCard kind="offer" label={t(dict, "mobileApp.diagram.offer")} example={t(dict, "mobileApp.diagram.offerExample")} />
      </div>
    </div>
  );
}

function HomeRoleCard({ kind, label, example }: { kind: "ask" | "offer"; label: string; example: string }) {
  const ask = kind === "ask";
  return (
    <div className="flex items-center gap-[7px] rounded-[10px] border border-[#e6e4df] bg-white px-2.5 py-1 xl:gap-2.5 xl:px-3.5 xl:py-3">
      <span className={`flex shrink-0 rounded-[7px] p-[5px] xl:p-[7px] ${ask ? "bg-[#e0f9f8]" : "bg-[#fff1ec]"}`}>
        <Glyph src={ask ? "/mobile-app/icons/ask.svg" : "/mobile-app/icons/offer.svg"} className={ask ? "size-4 xl:size-5" : "size-4 xl:size-5"} />
      </span>
      <span className="min-w-0">
        <span className="block text-[10px] font-semibold leading-[14px] text-[#6b6b6b] xl:text-[11px] xl:leading-4">{label}</span>
        <span
          className={[
            "block whitespace-nowrap font-semibold text-[#1e1e1e]",
            ask ? "text-[12px] leading-[17px]" : "text-[11.5px] leading-[17px]",
            "xl:text-[15px] xl:leading-[21px]",
          ].join(" ")}
        >
          {example}
        </span>
      </span>
    </div>
  );
}

function RoleCard({ kind, label, example }: { kind: "ask" | "offer"; label: string; example: string }) {
  const ask = kind === "ask";
  return (
    <div className="flex items-center gap-[7px] rounded-[10px] border border-[#e6e4df] bg-white px-2.5 py-2 lg:gap-2.5 lg:px-3.5 lg:py-3">
      <span className={`flex shrink-0 rounded-[7px] p-[5px] lg:p-[7px] ${ask ? "bg-[#e0f9f8]" : "bg-[#fff1ec]"}`}>
        <Glyph src={ask ? "/mobile-app/icons/ask.svg" : "/mobile-app/icons/offer.svg"} className="size-4 lg:size-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-[10px] font-semibold leading-[14px] text-[#6b6b6b] lg:text-[11px] lg:leading-4">{label}</span>
        <span className="block text-[12px] font-semibold leading-[17px] text-[#1e1e1e] lg:whitespace-nowrap lg:text-[15px] lg:leading-[21px]">
          {example}
        </span>
      </span>
    </div>
  );
}
