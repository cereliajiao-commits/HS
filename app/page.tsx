import type { Metadata } from 'next';
import HomePage from '@/components/HomePage';
import HomeStructuredData from '@/components/HomeStructuredData';
import type { Language } from '@/components/LanguageProvider';
import { getLanguage, languageAlternates, languageUrl } from '@/lib/seo';
import { translations } from '@/data/translations';

const SITE_URL = 'https://www.hsaxle.com';

export async function generateMetadata({ searchParams }: { searchParams?: { lang?: string } }): Promise<Metadata> {
  const lang = getLanguage(searchParams?.lang);
  const copy = translations[lang];
  const title = lang === 'zh'
    ? '衡水宏盛汽车配件有限公司｜HONGSHENG重卡零部件制造商'
    : lang === 'en'
      ? 'Hengshui Hongsheng Auto Parts | HONGSHENG Truck Parts Manufacturer'
      : `${copy['hero.title1']} ${copy['hero.titleHighlight']} | HONGSHENG Auto Parts`;
  const description = lang === 'en'
    ? 'Hengshui Hongsheng Auto Parts is the official HONGSHENG truck parts manufacturer in China, supplying steering, suspension, driveline and forged components for heavy-duty vehicles and machinery.'
    : copy['hero.subtitle'];
  const canonical = languageUrl(SITE_URL, '/', lang);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical, languages: languageAlternates(SITE_URL, '/') },
    openGraph: { type: 'website', url: canonical, title, description, siteName: 'HONGSHENG Auto Parts', locale: ({ en: 'en_US', zh: 'zh_CN', ru: 'ru_RU', ar: 'ar_SA', es: 'es_ES', pt: 'pt_BR', fr: 'fr_FR', ja: 'ja_JP', ko: 'ko_KR', de: 'de_DE', it: 'it_IT', nl: 'nl_NL', tr: 'tr_TR', pl: 'pl_PL', id: 'id_ID' } as Record<Language, string>)[lang] },
  };
}

export default function Page({ searchParams }: { searchParams?: { lang?: string } }) {
  const lang = getLanguage(searchParams?.lang);
  return (
    <>
      <HomeStructuredData lang={lang} />
      // The URL is the source of truth. Passing the resolved language even for
      // the canonical root path prevents an old localStorage language from
      // overwriting the server-rendered English homepage after a language switch.
      <HomePage initialLanguage={lang} />
    </>
  );
}
