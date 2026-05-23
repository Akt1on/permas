import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Phone, Check, MapPin, ArrowRight } from "lucide-react";
import { fetchServices, fetchSettings } from "@/lib/site-data";
import { Section } from "@/components/site/Section";
import { CallbackForm } from "@/components/site/CallbackForm";

const BASE = "https://permasfalt59.ru";

// Все города Пермского края с SEO-данными
export const CITIES: Record<string, {
  name: string;
  nameRod: string; // родительный падеж
  namePred: string; // предложный падеж
  region?: string;
  description: string;
  population?: string;
  uniqueText?: string; // уникальный SEO-абзац для каждого города
}> = {
  "perm": {
    name: "Пермь", nameRod: "Перми", namePred: "Перми",
    description: "Краевой центр. Работаем по всем районам: Дзержинский, Кировский, Ленинский, Мотовилихинский, Орджоникидзевский, Пермский, Свердловский, Индустриальный.",
    population: "1 000 000+",
    uniqueText: "В Перми выполняем более 60% объектов компании. Знаем специфику каждого района — от частного сектора Орджоникидзевского до промзон Индустриального. Средний объект: асфальтирование дворовой территории 300–800 м².",
  },
  "krasnokamsk": {
    name: "Краснокамск", nameRod: "Краснокамска", namePred: "Краснокамске",
    description: "Промышленный город в 30 км от Перми. Выполняем асфальтирование дворов, парковок и промышленных площадок.",
    population: "50 000",
    uniqueText: "Краснокамск — 30 минут от Перми, работаем здесь регулярно. Популярные запросы: асфальтирование промышленных территорий и подъездных путей к складским комплексам вдоль Краснокамского шоссе.",
  },
  "berezniki": {
    name: "Березники", nameRod: "Березников", namePred: "Березниках",
    description: "Второй по величине город Пермского края. Выполняем все виды дорожных и благоустроительных работ.",
    population: "140 000",
    uniqueText: "Березники — второй по населению город края. Выезжаем на объекты в Березниках силами мобильной бригады с базированием в Перми. Специализация: ямочный ремонт парковок и асфальтирование дворов ТСЖ.",
  },
  "solikamsk": {
    name: "Соликамск", nameRod: "Соликамска", namePred: "Соликамске",
    description: "Соликамск и прилегающие территории. Асфальтирование, тротуарная плитка, земляные работы под ключ.",
    population: "90 000",
    uniqueText: "Соликамск в 150 км от Перми — работаем вахтовым методом при объёме от 500 м². Частые проекты: асфальтирование территорий промышленных предприятий и укладка плитки у административных зданий.",
  },
  "chaykovskiy": {
    name: "Чайковский", nameRod: "Чайковского", namePred: "Чайковском",
    description: "Город на юге Пермского края. Выполняем благоустройство дворов, парковок, подъездных путей.",
    population: "82 000",
    uniqueText: "Чайковский — на юге края, ≈200 км от Перми. Выезжаем при заказе от 300 м², стоимость выезда включается в смету. Востребовано: асфальтирование частных домовладений и тротуарная плитка у коммерческих объектов.",
  },
  "kungur": {
    name: "Кунгур", nameRod: "Кунгура", namePred: "Кунгуре",
    description: "Исторический город в 90 км от Перми. Асфальтирование и комплексное благоустройство.",
    population: "65 000"
  },
  "lysva": {
    name: "Лысьва", nameRod: "Лысьвы", namePred: "Лысьве",
    description: "Промышленный город в восточной части края. Работаем с промышленными объектами и жилыми дворами.",
    population: "60 000"
  },
  "chusovoy": {
    name: "Чусовой", nameRod: "Чусового", namePred: "Чусовом",
    description: "Город на реке Чусовой. Выполняем дорожные работы и благоустройство территорий.",
    population: "40 000"
  },
  "dobryanka": {
    name: "Добрянка", nameRod: "Добрянки", namePred: "Добрянке",
    description: "Город-спутник Перми, 50 км к северу. Дворовое и промышленное асфальтирование.",
    population: "35 000"
  },
  "osa": {
    name: "Оса", nameRod: "Осы", namePred: "Осе",
    description: "Районный центр на западе края. Асфальтирование дворов и коммерческих территорий.",
    population: "22 000"
  },
  "nytva": {
    name: "Нытва", nameRod: "Нытвы", namePred: "Нытве",
    description: "Небольшой промышленный город. Работаем по всему Нытвенскому району.",
    population: "20 000"
  },
  "vereshchagino": {
    name: "Верещагино", nameRod: "Верещагино", namePred: "Верещагино",
    description: "Транспортный узел Пермского края. Асфальтирование и благоустройство.",
    population: "23 000"
  },
  "perm-rayon": {
    name: "Пермский район", nameRod: "Пермского района", namePred: "Пермском районе",
    description: "Все посёлки и деревни Пермского района: Култаево, Лобаново, Фролы, Новые Ляды, Двуречное и другие.",
  },
};

export const Route = createFileRoute("/goroda/$city")({
  loader: ({ params }) => {
    const city = CITIES[params.city];
    if (!city) throw notFound();
    return { city: params.city, cityData: city };
  },
  head: ({ loaderData, params }) => {
    const c = loaderData?.cityData;
    if (!c) return { meta: [] };
    const title = `Асфальтирование в ${c.nameRod} — цены, выезд, договор | Пермь Асфальт 59`;
    const description = `Асфальтирование в ${c.nameRod} от 1500 ₽/м². Укладка тротуарной плитки, земляные работы, ямочный ремонт, аренда спецтехники. Бесплатный выезд, гарантия 3 года. Звоните!`;
    const url = `${BASE}/goroda/${params.city}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "keywords", content: `асфальтирование ${c.nameRod}, укладка асфальта ${c.nameRod}, тротуарная плитка ${c.nameRod}, благоустройство ${c.nameRod}, асфальт ${c.nameRod} цена` },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
        { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/86436dad-abae-4682-9964-504f274a9b76/id-preview-3224c9f9--608fd283-cf0f-4131-9730-eb2ddbd48d07.lovable.app-1778667243290.png" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "@id": BASE + "/#business",
            name: "Пермь Асфальт 59",
            url: BASE,
            telephone: "+73422777710",
            areaServed: [
              { "@type": "City", name: c.name },
              { "@type": "AdministrativeArea", name: "Пермский край" },
            ],
            address: {
              "@type": "PostalAddress",
              addressLocality: "Пермь",
              addressRegion: "Пермский край",
              addressCountry: "RU",
            },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Главная", item: BASE + "/" },
              { "@type": "ListItem", position: 2, name: "Города", item: BASE + "/goroda" },
              { "@type": "ListItem", position: 3, name: c.name, item: url },
            ],
          }),
        },
      ],
    };
  },
  component: CityPage,
});

const SERVICE_SLUGS = [
  { slug: "asfaltirovanie", label: "Асфальтирование" },
  { slug: "trotuarnaya-plitka", label: "Тротуарная плитка" },
  { slug: "yamochnyy-remont", label: "Ямочный ремонт" },
  { slug: "zemlyanie-raboty", label: "Земляные работы" },
  { slug: "demontazh", label: "Демонтаж" },
  { slug: "vyvoz-musora", label: "Вывоз мусора" },
  { slug: "arenda-spetstekhniki", label: "Аренда спецтехники" },
  { slug: "dostavka-nerudnykh", label: "Доставка материалов" },
];

function CityPage() {
  const { city } = Route.useParams();
  const { cityData: c } = Route.useLoaderData();
  const { data: settings } = useQuery({ queryKey: ["settings"], queryFn: fetchSettings });
  const { data: services = [] } = useQuery({ queryKey: ["services"], queryFn: fetchServices });
  const phone = settings?.contacts?.phone ?? "+7 (342) 277-77-10";

  return (
    <>
      {/* Breadcrumbs */}
      <nav aria-label="Хлебные крошки" className="container-x pt-6 pb-0">
        <ol className="flex items-center gap-2 text-xs text-muted-foreground" itemScope itemType="https://schema.org/BreadcrumbList">
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <Link to="/" itemProp="item" className="hover:text-primary transition"><span itemProp="name">Главная</span></Link>
            <meta itemProp="position" content="1" />
          </li>
          <span>/</span>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <Link to="/goroda" itemProp="item" className="hover:text-primary transition"><span itemProp="name">Города</span></Link>
            <meta itemProp="position" content="2" />
          </li>
          <span>/</span>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <span itemProp="name" className="text-foreground">{c.name}</span>
            <meta itemProp="position" content="3" />
          </li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/50" />
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[120px] animate-glow-pulse" />
        <div className="container-x relative z-10">
          <div className="glass rounded-3xl border border-border/50 p-10 shadow-2xl max-w-3xl">
            <div className="flex items-center gap-2 text-primary text-xs uppercase tracking-widest mb-3">
              <MapPin className="h-4 w-4" />
              {c.name} · Пермский край
            </div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Асфальтирование в {c.nameRod}
            </h1>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              Профессиональные дорожные работы и благоустройство в {c.namePred}. Бесплатный выезд замерщика, договор и гарантия 3 года.
            </p>
            {c.uniqueText && (
              <p className="mt-3 text-sm text-muted-foreground/80 leading-relaxed">
                {c.uniqueText}
              </p>
            )}
            <div className="mt-6 grid sm:grid-cols-3 gap-3 text-sm">
              {["Выезд в {city} бесплатно", "Гарантия 3 года", "Работаем с НДС"].map((t) => (
                <div key={t} className="flex items-center gap-2 text-muted-foreground">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  {t.replace("{city}", c.nameRod)}
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="btn-gold rounded-xl px-6 py-3 font-semibold flex items-center justify-center gap-2">
                <Phone className="h-4 w-4" /> {phone}
              </a>
              <Link to="/services" className="rounded-xl border border-primary/40 px-6 py-3 font-semibold text-primary hover:bg-primary/5 transition text-center">
                Все услуги
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services grid for this city */}
      <Section
        eyebrow={`Услуги в ${c.nameRod}`}
        title={<>Что делаем в <span className="text-gradient-gold">{c.nameRod}</span></>}
        subtitle={c.description}
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <Link
              key={s.id}
              to="/services/$slug"
              params={{ slug: s.slug }}
              className="group glass rounded-2xl p-6 border border-border/40 hover:border-primary/40 hover:bg-primary/5 transition"
            >
              <div className="font-semibold text-lg mb-2">{s.title} в {c.nameRod}</div>
              <div className="text-sm text-muted-foreground line-clamp-2 mb-4">{s.short_description}</div>
              <div className="flex items-center justify-between">
                <span className="text-primary font-display font-bold">
                  от {Number(s.price_from).toLocaleString("ru-RU")} ₽
                  <span className="text-xs text-muted-foreground"> / {s.price_unit}</span>
                </span>
                <ArrowRight className="h-4 w-4 text-primary group-hover:translate-x-1 transition" />
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Why us block */}
      <Section eyebrow="Почему мы" title="Преимущества работы с нами">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { title: "Работаем в " + c.namePred, desc: "Выезд замерщика бесплатно, без предоплаты. Смету готовим за 24 часа." },
            { title: "Гарантия 3 года", desc: "На все виды работ. Гарантия прописана в договоре." },
            { title: "Сертифицированные материалы", desc: "Используем асфальтобетон и плитку от пермских заводов с паспортами качества." },
            { title: "Работаем с юр. лицами", desc: "НДС, безнал, акты, счета-фактуры, исполнительная документация." },
          ].map((item) => (
            <div key={item.title} className="glass rounded-2xl p-6 border border-border/40">
              <div className="h-10 w-10 rounded-xl bg-primary/15 grid place-items-center mb-4">
                <Check className="h-5 w-5 text-primary" />
              </div>
              <div className="font-semibold mb-2">{item.title}</div>
              <div className="text-sm text-muted-foreground">{item.desc}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ for city */}
      <Section eyebrow="Вопросы и ответы" title={`FAQ: асфальтирование в ${c.nameRod}`}>
        <div className="max-w-3xl space-y-4">
          {[
            {
              q: `Вы работаете в ${c.namePred}?`,
              a: `Да, мы регулярно выполняем заказы в ${c.namePred} и ${c.nameRod}. Выезд замерщика — бесплатно. Доставляем технику и материалы собственным транспортом.`
            },
            {
              q: `Сколько стоит асфальтирование 100 м² в ${c.nameRod}?`,
              a: `Ориентировочная стоимость — от 1 500 ₽/м², итого около 150 000 ₽ за 100 м² с материалами и подготовкой основания. Точная цена зависит от состояния основания и сложности объекта. Готовим смету бесплатно после выезда.`
            },
            {
              q: "Как быстро можно получить смету?",
              a: "Оставьте заявку на сайте или позвоните. Замерщик выедет в течение 1–2 рабочих дней, смета — в день выезда или на следующий день."
            },
          ].map((faq) => (
            <div key={faq.q} className="glass rounded-2xl p-6 border border-border/40">
              <div className="font-semibold mb-2">{faq.q}</div>
              <div className="text-sm text-muted-foreground">{faq.a}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section eyebrow="Заявка" title={`Заказать работы в ${c.nameRod}`} subtitle="Оставьте заявку — перезвоним в течение 30 минут">
        <div className="max-w-lg glass rounded-2xl p-8 border border-border/40">
          <CallbackForm source={`city:${city}`} />
        </div>
      </Section>

      {/* Links to other cities */}
      <Section eyebrow="Другие города" title="Работаем по всему Пермскому краю">
        <div className="flex flex-wrap gap-3">
          {Object.entries(CITIES)
            .filter(([slug]) => slug !== city)
            .map(([slug, cd]) => (
              <Link key={slug} to="/goroda/$city" params={{ city: slug }} className="rounded-full border border-border/50 px-4 py-2 text-sm hover:border-primary/50 hover:text-primary transition">
                {cd.name}
              </Link>
            ))}
        </div>
      </Section>
    </>
  );
}
