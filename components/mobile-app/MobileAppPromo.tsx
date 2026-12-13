import type { Dictionary, Lang } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import { publicPageContainerClass } from "@/components/public/publicStyles";
import MatchDiagram from "@/components/mobile-app/MatchDiagram";
import { AppStoreLink, HowLink } from "@/components/mobile-app/StoreActions";

export default function MobileAppPromo({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  return (
    <section className="bg-[#f8f7f5] py-3 xl:py-[22px]">
      <div className={`${publicPageContainerClass} flex flex-col items-start gap-[9px] xl:flex-row xl:items-center xl:gap-[22px]`}>
        <div className="flex w-full flex-col items-start gap-1.5 xl:w-[640px] xl:shrink-0 xl:gap-2">
          <p className="order-1 rounded-full bg-[#e0f9f8] px-[11px] py-1 text-[11px] font-bold uppercase leading-[15px] tracking-[0.88px] text-[#107b80]">
            {t(dict, "mobileApp.home.badge")}
          </p>
          <h2 className="order-2 text-[28px] font-bold leading-[31px] tracking-[-0.84px] text-[#1e1e1e] xl:text-[48px] xl:leading-[50px] xl:tracking-[-1.44px]">
            {t(dict, "mobileApp.home.title")}
          </h2>
          <p className="order-3 text-[16px] font-semibold leading-[21px] text-[#107b80] xl:text-[20px] xl:leading-[25px]">
            {t(dict, "mobileApp.home.lead")}
          </p>
          <p className="order-5 text-[14px] leading-[19px] text-[#6b6b6b] xl:order-4 xl:text-[15px] xl:leading-[21px]">
            {t(dict, "mobileApp.home.body")}
          </p>
          <p className="order-6 text-[14px] font-semibold leading-[19px] text-[#1e1e1e] xl:order-5 xl:text-[16px] xl:leading-[22px]">
            {t(dict, "mobileApp.home.network")}
          </p>
          <a
            href="#home-service-search"
            className="order-4 inline-flex h-10 items-center justify-center rounded-lg bg-[#e0f9f8] px-3.5 text-[14px] font-semibold leading-5 text-[#107b80] transition hover:bg-[#d2f3f1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#107b80] xl:order-6 xl:h-9 xl:text-[15px]"
          >
            {t(dict, "mobileApp.home.catalog")}
          </a>
          <div className="order-7 flex w-full items-center gap-3 xl:gap-3.5">
            <div className="flex flex-col items-start gap-1 xl:flex-row xl:gap-2">
              <AppStoreLink size="home" label={t(dict, "mobileApp.home.appStore")} />
              <HowLink size="home" href={`/${lang}/app`} label={t(dict, "mobileApp.home.how")} />
              <p className="flex items-center gap-[7px] text-[12px] font-medium leading-[17px] text-[#6b6b6b] xl:hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/mobile-app/icons/play.svg" alt="" className="size-4" />
                <span>{t(dict, "mobileApp.home.play")}</span>
              </p>
            </div>
            <div className="flex flex-col items-center gap-px xl:flex-row xl:items-center xl:gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/mobile-app/icons/qr-app-store.svg"
                alt={t(dict, "mobileApp.home.qrAlt")}
                width={74}
                height={74}
                className="size-[74px] shrink-0"
              />
              <p className="text-[11px] font-semibold leading-[15px] text-[#1e1e1e] xl:hidden">{t(dict, "mobileApp.home.qrScan")}</p>
              <div className="hidden flex-col gap-[3px] xl:flex">
                <p className="text-[13px] font-semibold leading-[19px] text-[#1e1e1e]">{t(dict, "mobileApp.home.qrCaption")}</p>
                <p className="flex items-center gap-[7px] text-[14px] font-medium leading-5 text-[#6b6b6b]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/mobile-app/icons/play.svg" alt="" className="size-4" />
                  <span>{t(dict, "mobileApp.home.play")}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
        <MatchDiagram variant="home" tone="light" dict={dict} />
      </div>
    </section>
  );
}
