import type { Dictionary } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import { publicPageContainerClass } from "@/components/public/publicStyles";
import MatchDiagram from "@/components/mobile-app/MatchDiagram";
import { AppStoreLink, HowLink, InstallRow } from "@/components/mobile-app/StoreActions";

function Glyph({ src, className }: { src: string; className: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" className={className} />
  );
}

function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <p className={`text-[12px] font-bold uppercase leading-[18px] tracking-[0.08em] ${light ? "text-[#7edfd4]" : "text-[#107b80]"}`}>
      {children}
    </p>
  );
}

function SectionTitle({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <h2
      className={`max-w-[880px] text-[32px] font-bold leading-[38px] tracking-[-0.96px] sm:text-[46px] sm:leading-[50px] sm:tracking-[-1.38px] ${
        light ? "text-white sm:text-[48px] sm:leading-[52px] sm:tracking-[-1.44px]" : "text-[#1e1e1e]"
      }`}
    >
      {children}
    </h2>
  );
}

function SectionLead({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <p className={`max-w-[830px] text-[16px] leading-[24px] sm:text-[18px] sm:leading-[27px] ${light ? "text-[#cce7e4]" : "text-[#6b6b6b]"}`}>
      {children}
    </p>
  );
}

function Steps({ tone, steps }: { tone: "teal" | "coral"; steps: { title: string; body: string }[] }) {
  const coral = tone === "coral";
  return (
    <ol>
      {steps.map((step, index) => (
        <li key={step.title} className={index > 0 ? "border-t border-[#e6e4df]" : ""}>
          <div className="flex items-start gap-3 py-3.5">
            <span
              className={`inline-flex rounded-full px-2 py-1 text-[11px] font-bold leading-4 ${
                coral ? "bg-[#fff1ec] text-[#924630]" : "bg-[#eaf6f5] text-[#107b80]"
              }`}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>
              <span className="block text-[16px] font-semibold leading-[21px] text-[#1e1e1e]">{step.title}</span>
              <span className="mt-[3px] block text-[14px] leading-[21px] text-[#6b6b6b]">{step.body}</span>
            </span>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function MobileAppLanding({ dict }: { dict: Dictionary }) {
  const customerSteps = [1, 2, 3].map((n) => ({
    title: t(dict, `mobileApp.start.customer.s${n}title`),
    body: t(dict, `mobileApp.start.customer.s${n}body`),
  }));
  const specialistSteps = [1, 2, 3, 4].map((n) => ({
    title: t(dict, `mobileApp.start.specialist.s${n}title`),
    body: t(dict, `mobileApp.start.specialist.s${n}body`),
  }));

  return (
    <div className="bg-white text-[#1e1e1e]">
      <section className="bg-white py-7 lg:py-14">
        <div className={`${publicPageContainerClass} flex flex-col items-start gap-[22px] lg:flex-row lg:items-center lg:gap-[52px]`}>
          <div className="flex w-full max-w-[610px] flex-col items-start gap-4 lg:gap-[18px]">
            <p className="rounded-full bg-[#eaf6f5] px-[11px] py-[5px] text-[12px] font-bold uppercase leading-[17px] tracking-[0.08em] text-[#107b80]">
              {t(dict, "mobileApp.hero.kicker")}
            </p>
            <h1 className="text-[38px] font-bold leading-[40px] tracking-[-1.14px] lg:text-[64px] lg:leading-[66px] lg:tracking-[-1.92px]">
              {t(dict, "mobileApp.hero.title1")}
              <br />
              {t(dict, "mobileApp.hero.title2")}
            </h1>
            <p className="text-[17px] leading-[26px] text-[#6b6b6b] lg:text-[20px] lg:leading-[29px]">
              {t(dict, "mobileApp.hero.lead")}
            </p>
            <div className="flex flex-wrap gap-2 lg:gap-3">
              <AppStoreLink label={t(dict, "mobileApp.promo.appStore")} />
              <HowLink href="#how" label={t(dict, "mobileApp.hero.how")} />
            </div>
            <InstallRow
              alt={t(dict, "mobileApp.promo.qrAlt")}
              caption={t(dict, "mobileApp.promo.qrCaption")}
              play={t(dict, "mobileApp.promo.play")}
            />
          </div>
          <MatchDiagram tone="dark" dict={dict} />
        </div>
      </section>

      <section className="bg-[#f8f7f5] py-14 lg:py-[82px]">
        <div className={`${publicPageContainerClass} flex flex-col gap-8 lg:gap-9`}>
          <div className="flex flex-col gap-2.5">
            <Eyebrow>{t(dict, "mobileApp.roles.kicker")}</Eyebrow>
            <SectionTitle>{t(dict, "mobileApp.roles.title")}</SectionTitle>
            <SectionLead>{t(dict, "mobileApp.roles.body")}</SectionLead>
          </div>
          <div className="flex flex-col items-center gap-5 rounded-2xl border border-[#e6e4df] bg-white px-5 py-6 sm:px-8 sm:py-[30px]">
            <p className="inline-flex items-center gap-2.5 rounded-full bg-[#f8f7f5] px-[11px] py-1.5 text-[14px] font-semibold leading-5">
              <Glyph src="/mobile-app/icons/person.svg" className="size-[19px]" />
              {t(dict, "mobileApp.roles.you")}
            </p>
            <div className="flex w-full flex-col items-stretch gap-4 lg:flex-row lg:items-center lg:gap-5">
              <div className="flex flex-1 flex-col items-center gap-2.5 rounded-[10px] bg-[#eaf6f5] px-5 py-5">
                <span className="rounded-lg bg-white p-2">
                  <Glyph src="/mobile-app/icons/search.svg" className="size-[22px]" />
                </span>
                <p className="text-center text-[22px] font-bold leading-[26px] text-[#107b80]">{t(dict, "mobileApp.roles.customer")}</p>
                <p className="text-center text-[16px] leading-[23px]">{t(dict, "mobileApp.roles.need")}</p>
              </div>
              <Glyph src="/mobile-app/icons/swap.svg" className="mx-auto size-7 rotate-90 lg:rotate-0" />
              <div className="flex flex-1 flex-col items-center gap-2.5 rounded-[10px] bg-[#fff1ec] px-5 py-5">
                <span className="rounded-lg bg-white p-2">
                  <Glyph src="/mobile-app/icons/offer-coral.svg" className="size-[22px]" />
                </span>
                <p className="text-center text-[22px] font-bold leading-[26px] text-[#924630]">{t(dict, "mobileApp.roles.specialist")}</p>
                <p className="text-center text-[16px] leading-[23px]">{t(dict, "mobileApp.roles.can")}</p>
              </div>
            </div>
            <p className="text-center text-[14px] font-medium leading-[21px] text-[#6b6b6b]">{t(dict, "mobileApp.roles.note")}</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-[82px]">
        <div className={`${publicPageContainerClass} flex flex-col gap-8 lg:gap-9`}>
          <div className="flex flex-col gap-2.5">
            <Eyebrow>{t(dict, "mobileApp.match.kicker")}</Eyebrow>
            <SectionTitle>{t(dict, "mobileApp.match.title")}</SectionTitle>
            <SectionLead>{t(dict, "mobileApp.match.body")}</SectionLead>
          </div>
          <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
            <MatchNode tone="teal" icon="/mobile-app/icons/node-ask.svg" label={t(dict, "mobileApp.diagram.ask")} title={t(dict, "mobileApp.diagram.askExample")} body={t(dict, "mobileApp.match.askNote")} />
            <span className="text-center text-[22px] font-semibold leading-[26px] text-[#107b80]" aria-hidden>
              <span className="lg:hidden">↓</span>
              <span className="hidden lg:inline">→</span>
            </span>
            <MatchNode tone="line" icon="/mobile-app/icons/node-ai.svg" label={t(dict, "mobileApp.match.ai")} title={t(dict, "mobileApp.match.aiTitle")} body={t(dict, "mobileApp.match.aiNote")} />
            <span className="text-center text-[22px] font-semibold leading-[26px] text-[#107b80]" aria-hidden>
              <span className="lg:hidden">↓</span>
              <span className="hidden lg:inline">←</span>
            </span>
            <MatchNode tone="coral" icon="/mobile-app/icons/node-offer.svg" label={t(dict, "mobileApp.diagram.offer")} title={t(dict, "mobileApp.diagram.offerExample")} body={t(dict, "mobileApp.match.offerNote")} />
          </div>
        </div>
      </section>

      <section id="how" className="scroll-mt-24 bg-[#f8f7f5] py-14 lg:py-[82px]">
        <div className={`${publicPageContainerClass} flex flex-col gap-8 lg:gap-9`}>
          <div className="flex flex-col gap-2.5">
            <Eyebrow>{t(dict, "mobileApp.start.kicker")}</Eyebrow>
            <SectionTitle>{t(dict, "mobileApp.start.title")}</SectionTitle>
            <SectionLead>{t(dict, "mobileApp.start.body")}</SectionLead>
          </div>
          <div className="grid items-start gap-5 lg:grid-cols-2">
            <article className="overflow-hidden rounded-xl border border-[#e6e4df] bg-white">
              <header className="flex items-center gap-3 bg-[#eaf6f5] px-[22px] py-4">
                <span className="rounded-lg bg-white p-2">
                  <Glyph src="/mobile-app/icons/search.svg" className="size-[21px]" />
                </span>
                <span>
                  <span className="block text-[23px] font-bold leading-7">{t(dict, "mobileApp.start.customer.title")}</span>
                  <span className="block text-[13px] font-semibold leading-[18px] text-[#107b80]">{t(dict, "mobileApp.start.customer.sub")}</span>
                </span>
              </header>
              <div className="px-[22px] py-0.5">
                <Steps tone="teal" steps={customerSteps} />
              </div>
            </article>
            <article className="overflow-hidden rounded-xl border border-[#e6e4df] bg-white">
              <header className="flex items-center gap-3 bg-[#fff1ec] px-[22px] py-4">
                <span className="rounded-lg bg-white p-2">
                  <Glyph src="/mobile-app/icons/offer-coral.svg" className="size-[21px]" />
                </span>
                <span>
                  <span className="block text-[23px] font-bold leading-7">{t(dict, "mobileApp.start.specialist.title")}</span>
                  <span className="block text-[13px] font-semibold leading-[18px] text-[#924630]">{t(dict, "mobileApp.start.specialist.sub")}</span>
                </span>
              </header>
              <div className="px-[22px] py-0.5">
                <Steps tone="coral" steps={specialistSteps} />
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-[82px]">
        <div className={`${publicPageContainerClass} flex flex-col gap-8 lg:gap-9`}>
          <div className="flex flex-col gap-2.5">
            <Eyebrow>{t(dict, "mobileApp.terms.kicker")}</Eyebrow>
            <SectionTitle>{t(dict, "mobileApp.terms.title")}</SectionTitle>
            <SectionLead>{t(dict, "mobileApp.terms.body")}</SectionLead>
          </div>
          <div className="grid gap-3.5 lg:grid-cols-3">
            <TermCard icon="/mobile-app/icons/free.svg" title={t(dict, "mobileApp.terms.freeTitle")} body={t(dict, "mobileApp.terms.freeBody")} tint />
            <TermCard icon="/mobile-app/icons/lock.svg" title={t(dict, "mobileApp.terms.lockTitle")} body={t(dict, "mobileApp.terms.lockBody")} />
            <TermCard icon="/mobile-app/icons/chat.svg" title={t(dict, "mobileApp.terms.chatTitle")} body={t(dict, "mobileApp.terms.chatBody")} />
          </div>
        </div>
      </section>

      <section className="bg-[#0d2b2a] py-16 lg:py-[78px]">
        <div className={`${publicPageContainerClass} flex flex-col gap-8`}>
          <div className="flex flex-col gap-2.5">
            <Eyebrow light>{t(dict, "mobileApp.network.kicker")}</Eyebrow>
            <SectionTitle light>{t(dict, "mobileApp.network.title")}</SectionTitle>
            <SectionLead light>{t(dict, "mobileApp.network.body")}</SectionLead>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <NetworkCard kicker={t(dict, "mobileApp.network.lessKicker")} title={t(dict, "mobileApp.network.lessTitle")} note={t(dict, "mobileApp.network.lessNote")} mobileSrc="/mobile-app/icons/net-sparse-mobile.svg" desktopSrc="/mobile-app/icons/net-sparse.svg" />
            <NetworkCard kicker={t(dict, "mobileApp.network.moreKicker")} title={t(dict, "mobileApp.network.moreTitle")} note={t(dict, "mobileApp.network.moreNote")} mobileSrc="/mobile-app/icons/net-dense-mobile.svg" desktopSrc="/mobile-app/icons/net-dense.svg" />
          </div>
          <p className="text-[14px] leading-5 text-[#cce7e4]">{t(dict, "mobileApp.network.caption")}</p>
        </div>
      </section>

      <section className="bg-[#f8f7f5] py-12 lg:py-[66px]">
        <div className={publicPageContainerClass}>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#e6e4df] bg-[#eaf6f5] px-6 py-7 sm:px-10 sm:py-9 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[12px] font-bold uppercase leading-[18px] tracking-[0.08em] text-[#107b80]">{t(dict, "mobileApp.closing.kicker")}</p>
              <h2 className="mt-[11px] text-[32px] font-bold leading-[38px] tracking-[-0.96px] text-[#1e1e1e] sm:text-[41px] sm:leading-[46px] sm:tracking-[-1.23px]">
                {t(dict, "mobileApp.closing.title")}
              </h2>
              <p className="mt-[11px] text-[17px] leading-[25px] text-[#6b6b6b]">{t(dict, "mobileApp.closing.body")}</p>
            </div>
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/mobile-app/icons/qr-app-store.svg" alt={t(dict, "mobileApp.promo.qrAlt")} width={74} height={74} className="size-[74px] shrink-0" />
              <div className="flex flex-col items-start gap-2">
                <AppStoreLink label={t(dict, "mobileApp.promo.appStore")} />
                <p className="flex items-center gap-[7px] text-[14px] font-medium leading-5 text-[#6b6b6b]">
                  <Glyph src="/mobile-app/icons/play.svg" className="size-4" />
                  {t(dict, "mobileApp.promo.play")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function MatchNode({ tone, icon, label, title, body }: { tone: "teal" | "line" | "coral"; icon: string; label: string; title: string; body: string }) {
  const box = tone === "teal" ? "border-[#e6e4df] bg-[#eaf6f5]" : tone === "coral" ? "border-[#e6e4df] bg-[#fff1ec]" : "border-[#107b80] bg-white";
  const labelColor = tone === "coral" ? "text-[#924630]" : "text-[#107b80]";
  return (
    <article className={`flex min-h-[161px] flex-1 flex-col gap-2 rounded-xl border p-[22px] ${box}`}>
      <p className={`flex items-center gap-2 text-[13px] font-semibold leading-[19px] ${labelColor}`}>
        <Glyph src={icon} className="size-[19px]" />
        {label}
      </p>
      <p className="text-[20px] font-bold leading-[27px]">{title}</p>
      <p className="text-[14px] leading-5 text-[#6b6b6b]">{body}</p>
    </article>
  );
}

function TermCard({ icon, title, body, tint = false }: { icon: string; title: string; body: string; tint?: boolean }) {
  return (
    <article className={`flex flex-col gap-2.5 rounded-xl border border-[#e6e4df] px-[22px] py-[21px] ${tint ? "bg-[#eaf6f5]" : "bg-[#f8f7f5]"}`}>
      <span className="w-fit rounded-lg bg-white p-2">
        <Glyph src={icon} className="size-[21px]" />
      </span>
      <h3 className="text-[20px] font-bold leading-[26px]">{title}</h3>
      <p className="text-[15px] leading-[23px] text-[#6b6b6b]">{body}</p>
    </article>
  );
}

function NetworkCard({ kicker, title, note, mobileSrc, desktopSrc }: { kicker: string; title: string; note: string; mobileSrc: string; desktopSrc: string }) {
  return (
    <figure className="flex flex-col gap-2.5 rounded-xl border border-[#29504f] bg-[#153938] px-[22px] py-[19px]">
      <p className="text-[12px] font-bold uppercase leading-[18px] tracking-[0.08em] text-[#7edfd4]">{kicker}</p>
      <p className="text-[20px] font-semibold leading-[25px] text-white">{title}</p>
      <Glyph src={mobileSrc} className="h-[116px] w-full object-contain lg:hidden" />
      <Glyph src={desktopSrc} className="hidden h-[178px] w-full object-contain lg:block" />
      <p className="text-[14px] leading-[21px] text-[#cce7e4]">{note}</p>
    </figure>
  );
}
