import type { Metadata } from "next";
import { redirect } from "next/navigation";
import MobileAppLanding from "@/components/mobile-app/MobileAppLanding";
import { getDictionary, isSupportedLang, t, type Lang } from "@/lib/i18n";
import { SITE_DOMAIN } from "@/lib/seo/siteMetadata";

export function generateStaticParams() {
  return [{ lang: "ua" }, { lang: "ru" }, { lang: "de" }];
}

export async function generateMetadata({ params }: { params: { lang: string } }): Promise<Metadata> {
  const lang = params.lang === "ua" || params.lang === "ru" || params.lang === "de" ? params.lang : "ru";
  const dict = await getDictionary(lang);
  return {
    title: t(dict, "mobileApp.meta.title"),
    description: t(dict, "mobileApp.meta.description"),
    alternates: {
      canonical: `${SITE_DOMAIN}/${lang}/app`,
      languages: {
        uk: `${SITE_DOMAIN}/ua/app`,
        ru: `${SITE_DOMAIN}/ru/app`,
        de: `${SITE_DOMAIN}/de/app`,
      },
    },
  };
}

export default async function MobileAppPage({ params }: { params: { lang: string } }) {
  if (!isSupportedLang(params.lang)) redirect("/ru/app");
  const lang = params.lang as Lang;
  const dict = await getDictionary(lang);
  return <MobileAppLanding dict={dict} />;
}
