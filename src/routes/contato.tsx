import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Clock, Shield } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WHATSAPP_DISPLAY, WHATSAPP_PHONE } from "@/lib/whatsapp";

const TITLE = "Contato IPTV Samsung — Suporte Especializado no WhatsApp";
const DESCRIPTION =
  "Fale com o suporte humano do IPTV Samsung pelo WhatsApp todos os dias: teste grátis, instalação no Tizen OS, assinatura de planos e renovação imediata.";

const CHANNELS = [
  {
    icon: MessageCircle,
    t: "Teste Grátis e Assinatura",
    d: "Quer testar na sua Smart TV Samsung ou ativar um plano hoje? Receba atendimento rápido com passo a passo.",
    k: "Assinatura e Teste IPTV Samsung",
  },
  {
    icon: Clock,
    t: "Renovação de Plano",
    d: "Seu ciclo está perto de vencer? Renove sem perder seus canais favoritos nem reconfigurar o aplicativo.",
    k: "Renovação IPTV Samsung",
  },
  {
    icon: Shield,
    t: "Suporte Técnico Tizen",
    d: "Precisa trocar de player na Samsung Store, ajustar DNS ou calibrar 4K? Acompanhamos foto a foto.",
    k: "Suporte Técnico IPTV Samsung",
  },
];

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/contato" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/contato`,
          mainEntity: {
            "@type": "Organization",
            name: "IPTV Samsung",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: `+${WHATSAPP_PHONE}`,
              contactType: "customer support",
              availableLanguage: ["Portuguese"],
              areaServed: "BR",
            },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Contato", item: `${SITE_URL}/contato` },
          ],
        }),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Atendimento Humano"
          title={
            <>
              Fale com a equipe{" "}
              <span className="gradient-text">IPTV Samsung</span>
            </>
          }
          description="Suporte direto pelo WhatsApp todos os dias, incluindo finais de semana e horários de jogos ao vivo. Escolha o motivo do contato abaixo."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {CHANNELS.map(({ icon: Icon, t, d, k }) => (
            <article key={t} className="metal-card flex flex-col rounded-xl p-7">
              <div className="grid size-11 place-items-center rounded-lg border border-sky-400/25 bg-primary/15 text-accent">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-foreground">{t}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{d}</p>
              <div className="mt-6">
                <WhatsAppButton keyword={k} label="Chamar no WhatsApp" variant="whatsapp" size="sm" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 metal-card-featured rounded-2xl p-8 text-center sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Canal Oficial • Todos os dias
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl">
            WhatsApp: {WHATSAPP_DISPLAY}
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Informe o modelo da sua Smart TV Samsung na primeira mensagem para agilizar sua ativação.
          </p>
        </div>
      </section>
    </div>
  );
}
