import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Award, Shield, Truck, Users } from "lucide-react";
import { fetchSettings } from "@/lib/site-data";
import { Section } from "@/components/site/Section";

const BASE = "https://permasfalt59.ru";
const ABOUT_URL = BASE + "/about";
const ABOUT_TITLE = "О компании Пермь Асфальт 59 — асфальтирование в Перми с 2010 года";
const ABOUT_DESCRIPTION = "Пермь Асфальт 59 — команда профессионалов по благоустройству и асфальтированию в Перми с 2010 года. Своя техника, опытные бригады, договор и гарантия 3 года.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: ABOUT_TITLE },
      { name: "description", content: ABOUT_DESCRIPTION },
      { name: "keywords", content: "Пермь Асфальт 59 о компании, асфальтирование Пермь компания, благоустройство Пермь подрядчик" },
      { property: "og:title", content: ABOUT_TITLE },
      { property: "og:description", content: ABOUT_DESCRIPTION },
      { property: "og:url", content: ABOUT_URL },
      { property: "og:site_name", content: "Пермь Асфальт 59" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: ABOUT_TITLE },
      { name: "twitter:description", content: ABOUT_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: ABOUT_URL }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "@id": ABOUT_URL + "/#page",
        name: ABOUT_TITLE,
        description: ABOUT_DESCRIPTION,
        url: ABOUT_URL,
        mainEntity: { "@type": "Organization", "@id": BASE + "/#organization" },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Главная", item: BASE + "/" },
            { "@type": "ListItem", position: 2, name: "О компании", item: ABOUT_URL },
          ],
        },
      }),
    }],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { data: settings } = useQuery({ queryKey: ["settings"], queryFn: fetchSettings });
  const about = settings?.about ?? {};
  return (
    <>
      <Section eyebrow="О нас" title={about.title ?? "Кладём асфальт и плитку с 2010 года"} subtitle={about.text}>
        <div className="grid md:grid-cols-4 gap-5 mb-12">
          {(about.stats ?? []).map((s: any, i: number) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-7 text-center">
              <div className="font-display text-5xl font-bold text-gradient-gold">{s.value}</div>
              <div className="mt-2 text-sm text-muted-foreground uppercase tracking-widest">{s.label}</div>
            </motion.div>
          ))}
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { i: Award, t: "Опыт", d: "Более 15 лет на рынке благоустройства Пермского края" },
            { i: Shield, t: "Гарантия", d: "3 года на работы под ключ. Договор и акт сдачи" },
            { i: Truck, t: "Своя техника", d: "Парк современной спецтехники — без посредников" },
            { i: Users, t: "Команда", d: "Опытные инженеры, бригадиры и операторы" },
          ].map((b, i) => {
            const Icon = b.i;
            return (
              <motion.div key={i}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass rounded-2xl p-7">
                <div className="h-11 w-11 rounded-xl btn-gold grid place-items-center mb-4"><Icon className="h-5 w-5" /></div>
                <div className="font-display font-bold text-lg mb-2">{b.t}</div>
                <p className="text-sm text-muted-foreground">{b.d}</p>
              </motion.div>
            );
          })}
        </div>
      </Section>
    </>
  );
}
