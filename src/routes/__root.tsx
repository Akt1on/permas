import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Outlet, createRootRouteWithContext, useRouter, useRouterState, HeadContent, Scripts, Link } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingContacts } from "@/components/site/FloatingContacts";
import { CookieBanner } from "@/components/site/CookieBanner";
import { PageTransition } from "@/components/site/PageTransition";
import appCss from "../styles.css?url";

const SITE_URL = "https://permasfalt59.ru";
const SITE_TITLE = "Пермь Асфальт 59 — асфальтирование и благоустройство в Перми";
const SITE_DESCRIPTION = "Асфальтирование, укладка плитки, демонтаж, спецтехника и благоустройство в Перми и Пермском крае. Гарантия 3 года. Бесплатный выезд.";
const OG_IMAGE = "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/86436dad-abae-4682-9964-504f274a9b76/id-preview-3224c9f9--608fd283-cf0f-4131-9730-eb2ddbd48d07.lovable.app-1778667243290.png";
// Квадратный логотип для schema.org (отдельно от OG-изображения)
const LOGO_URL = SITE_URL + "/logo.png";

const TOP_SERVICES = [
  { slug: "asfaltirovanie", label: "Асфальтирование" },
  { slug: "trotuarnaya-plitka", label: "Тротуарная плитка" },
  { slug: "yamochnyy-remont", label: "Ямочный ремонт" },
  { slug: "zemlyanye-raboty", label: "Земляные работы" },
  { slug: "demontazh", label: "Демонтаж" },
  { slug: "arenda-spetstekhniki", label: "Аренда спецтехники" },
];

function NotFoundComponent() {
  return (
    <div className="min-h-screen flex items-center bg-background px-4 py-20">
      <div className="container-x max-w-2xl mx-auto text-center">
        <div className="text-[8rem] font-display font-bold leading-none text-gradient-gold">404</div>
        <h1 className="text-2xl font-bold mt-2 mb-2">Страница не найдена</h1>
        <p className="text-muted-foreground mb-8">Возможно, адрес изменился или страница была удалена. Воспользуйтесь ссылками ниже.</p>
        <div className="flex flex-wrap gap-3 justify-center mb-8">
          {TOP_SERVICES.map((s) => (
            <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="rounded-full border border-border/60 px-4 py-2 text-sm hover:border-primary/50 hover:text-primary transition">{s.label}</Link>
          ))}
        </div>
        <div className="flex gap-3 justify-center">
          <Link to="/" className="btn-gold rounded-lg px-6 py-3 font-semibold inline-block">На главную</Link>
          <Link to="/contacts" className="rounded-lg border border-border px-6 py-3 font-semibold hover:border-primary/50 transition">Контакты</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  return (
    <div className="min-h-screen grid place-items-center bg-background px-4 text-center">
      <div>
        <h1 className="text-2xl font-bold">Что-то пошло не так</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
        <button onClick={() => { router.invalidate(); reset(); }} className="mt-6 btn-gold rounded-lg px-6 py-3 font-semibold">Попробовать снова</button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      // Keywords для Яндекс (учитывает keywords в отличие от Google)
      { name: "keywords", content: "асфальтирование Пермь, укладка асфальта Пермь, благоустройство Пермь, тротуарная плитка Пермь, демонтаж асфальта, земляные работы Пермь, аренда спецтехники Пермь, Пермь Асфальт 59" },
      // Robots
      { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
      { name: "googlebot", content: "index, follow" },
      { name: "yandex", content: "index, follow" },
      // Geo-теги — критично для локального SEO Яндекс
      { name: "geo.region", content: "RU-PER" },
      { name: "geo.placename", content: "Пермь" },
      { name: "geo.position", content: "58.010455;56.229443" },
      { name: "ICBM", content: "58.010455, 56.229443" },
      // Open Graph — дефолтные для страниц без своих OG
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Пермь Асфальт 59" },
      { property: "og:locale", content: "ru_RU" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Пермь Асфальт 59 — асфальтирование в Перми" },
      // Twitter / X
      { name: "theme-color", content: "#1a1814" },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: SITE_DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@permasfalt59" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      // ❌ НЕТ canonical здесь — каждая страница ставит свой canonical сама
      // Preconnect к CDN для ускорения LCP
      { rel: "preconnect", href: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev" },
      { rel: "dns-prefetch", href: "https://cemvklfruuuzhhvzrbrb.supabase.co" },
    ],
    scripts: [
      // Schema.org: LocalBusiness — максимально расширенный
      // aggregateRating вынесен отдельно и рендерится только на главной через index.tsx
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
          "@id": SITE_URL + "/#business",
          name: "Пермь Асфальт 59",
          alternateName: "ПермАсфальт 59",
          image: [OG_IMAGE],
          // logo должен быть квадратным/прямоугольным PNG, не OG-изображение
          logo: {
            "@type": "ImageObject",
            url: LOGO_URL,
            width: 512,
            height: 512,
          },
          url: SITE_URL,
          telephone: "+73422777710",
          email: "info@permasfalt59.ru",
          priceRange: "₽₽",
          currenciesAccepted: "RUB",
          paymentAccepted: "Наличные, банковский перевод, карта",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Шоссе Космонавтов, 328Л",
            addressLocality: "Пермь",
            addressRegion: "Пермский край",
            postalCode: "614015",
            addressCountry: "RU",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 58.010455,
            longitude: 56.229443,
          },
          areaServed: [
            { "@type": "City", name: "Пермь" },
            { "@type": "City", name: "Краснокамск" },
            { "@type": "City", name: "Березники" },
            { "@type": "City", name: "Соликамск" },
            { "@type": "City", name: "Чайковский" },
            { "@type": "City", name: "Кунгур" },
            { "@type": "AdministrativeArea", name: "Пермский край" },
          ],
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
            opens: "00:00",
            closes: "23:59",
          },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Услуги благоустройства",
            itemListElement: [
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Асфальтирование" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Укладка тротуарной плитки" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Демонтаж асфальта" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Земляные работы" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Аренда спецтехники" } },
            ],
          },
          sameAs: [
            "https://t.me/permasfalt59",
            "https://max.ru/u/f9LHodD0cOJAfKaId22-OuTE63T7HkTjiqXvvLJyteFC19eo4fV8WJ0kSjk",
          ],
          foundingDate: "2010",
          numberOfEmployees: { "@type": "QuantitativeValue", minValue: 10, maxValue: 50 },
        }),
      },
      // Schema.org: Organization (отдельно для бренда)
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": SITE_URL + "/#organization",
          name: "Пермь Асфальт 59",
          url: SITE_URL,
          logo: {
            "@type": "ImageObject",
            url: LOGO_URL,
            width: 512,
            height: 512,
          },
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+73422777710",
            contactType: "customer service",
            availableLanguage: "Russian",
            areaServed: "RU",
          },
          sameAs: [
            "https://t.me/permasfalt59",
            "https://max.ru/u/f9LHodD0cOJAfKaId22-OuTE63T7HkTjiqXvvLJyteFC19eo4fV8WJ0kSjk",
          ],
        }),
      },
      // Schema.org: WebSite (для sitelinks searchbox)
      // SearchAction убран — нет реальной страницы поиска
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": SITE_URL + "/#website",
          url: SITE_URL,
          name: "Пермь Асфальт 59",
          inLanguage: "ru-RU",
          publisher: { "@type": "Organization", "@id": SITE_URL + "/#organization" },
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className="dark">
      <head><HeadContent /></head>
      <body className="min-h-screen bg-background text-foreground">{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const isAdmin = path.startsWith("/admin");
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        {!isAdmin && <Header />}
        <main className={!isAdmin ? "pt-24" : ""}>
          <PageTransition path={path}>
            <Outlet />
          </PageTransition>
        </main>
        {!isAdmin && <Footer />}
        {!isAdmin && <FloatingContacts />}
        {!isAdmin && <CookieBanner />}
        <Toaster theme="dark" position="top-right" />
      </QueryClientProvider>
    </HelmetProvider>
  );
}
