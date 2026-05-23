import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { Section } from "@/components/site/Section";
import { CITIES } from "./goroda.$city";

const BASE = "https://permasfalt59.ru";

export const Route = createFileRoute("/goroda")({
  head: () => ({
    meta: [
      { title: "Асфальтирование в городах Пермского края — Пермь Асфальт 59" },
      { name: "description", content: "Выполняем асфальтирование, укладку тротуарной плитки и благоустройство в Перми, Краснокамске, Березниках, Соликамске, Чайковском, Кунгуре и других городах Пермского края." },
      { name: "keywords", content: "асфальтирование Пермский край, укладка асфальта города Пермский край, благоустройство Пермский край" },
      { property: "og:title", content: "Асфальтирование в городах Пермского края" },
      { property: "og:url", content: BASE + "/goroda" },
    ],
    links: [{ rel: "canonical", href: BASE + "/goroda" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Главная", item: BASE + "/" },
            { "@type": "ListItem", position: 2, name: "Города", item: BASE + "/goroda" },
          ],
        }),
      },
    ],
  }),
  component: CitiesPage,
});

function CitiesPage() {
  return (
    <>
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/50" />
        <div className="container-x relative z-10">
          <div className="glass rounded-3xl border border-border/50 p-12 shadow-2xl max-w-3xl">
            <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">География работ</div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Работаем по всему Пермскому краю
            </h1>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              Выполняем асфальтирование, укладку плитки, земляные работы и комплексное благоустройство в Перми и более чем в 10 городах края.
            </p>
          </div>
        </div>
      </section>

      <Section eyebrow="Города" title="Выберите ваш город">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Object.entries(CITIES).map(([slug, c]) => (
            <Link
              key={slug}
              to="/goroda/$city"
              params={{ city: slug }}
              className="group glass rounded-2xl p-6 border border-border/40 hover:border-primary/40 hover:bg-primary/5 transition"
            >
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-xl bg-primary/15 grid place-items-center shrink-0">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-lg">{c.name}</div>
                  {c.population && <div className="text-xs text-muted-foreground mb-2">~{c.population} чел.</div>}
                  <div className="text-sm text-muted-foreground line-clamp-2">{c.description}</div>
                </div>
              </div>
              <div className="mt-4 text-xs text-primary font-medium group-hover:underline">
                Асфальтирование в {c.nameRod} →
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
