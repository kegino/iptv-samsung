import { createFileRoute } from "@tanstack/react-router";
import {
  Zap,
  ShieldCheck,
  Tv,
  Film,
  Trophy,
  Headphones,
  Wifi,
  MonitorPlay,
  Globe,
  Sparkles,
} from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Benefícios do IPTV Samsung — 4K H265 Nativo no Tizen OS";
const DESCRIPTION =
  "Veja por que o IPTV Samsung entrega o melhor desempenho em TVs Crystal UHD, QLED, Neo QLED e OLED: 35.000+ canais, H265 sem travar, EPG completo e suporte humano.";

const BENEFITS = [
  {
    icon: Zap,
    title: "Servidores H265 sem travar",
    desc: "Compressão HEVC moderna somada a CDN dedicada no Brasil garante reprodução fluida em 4K mesmo em grandes clássicos.",
  },
  {
    icon: Tv,
    title: "35.000+ canais ao vivo",
    desc: "Grade nacional e internacional atualizada diariamente, organizada em pastas claras para navegar pelo controle Samsung.",
  },
  {
    icon: Film,
    title: "Filmes e séries em 4K",
    desc: "Catálogo sob demanda renovado toda semana com lançamentos de cinema, opções dubladas, originais e legendadas.",
  },
  {
    icon: Trophy,
    title: "Futebol e esportes ao vivo",
    desc: "Brasileirão, Libertadores, Champions League, Premier League, UFC, F1, NBA e pay-per-view sem custo adicional.",
  },
  {
    icon: MonitorPlay,
    title: "Nativo na Samsung Store",
    desc: "Funciona direto nos apps oficiais do Tizen OS — sem necessidade de TV Box, cabos extras ou segundo controle remoto.",
  },
  {
    icon: Globe,
    title: "M3U, MAG, HLS, MPEGTS e RTMP",
    desc: "Suporte completo a todos os protocolos modernos, além de uso liberado em celular, tablet, computador e Fire Stick.",
  },
  {
    icon: Wifi,
    title: "Estável em horários de pico",
    desc: "Balanceamento inteligente de rotas evita quedas e congelamentos em finais de campeonato e noites de domingo.",
  },
  {
    icon: ShieldCheck,
    title: "Ativação rápida e segura",
    desc: "Pagamento por Pix, cartão ou boleto em checkout oficial e envio imediato da lista configurada para o seu aparelho.",
  },
  {
    icon: Headphones,
    title: "Suporte humano por foto",
    desc: "Atendimento todos os dias pelo WhatsApp com especialistas em Smart TV Samsung para instalar, calibrar e renovar.",
  },
];

export const Route = createFileRoute("/beneficios")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/beneficios" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Benefícios", item: `${SITE_URL}/beneficios` },
          ],
        }),
      },
    ],
  }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Engenharia para Tizen OS"
          title={
            <>
              Por que o IPTV Samsung entrega{" "}
              <span className="gradient-text">imagem e estabilidade superiores</span>
            </>
          }
          description="Mais do que quantidade de canais: infraestrutura pensada para o processador, o painel 4K e os aplicativos da sua Smart TV Samsung."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, title, desc }) => (
            <article
              key={title}
              className="metal-card rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/45"
            >
              <div className="grid size-11 place-items-center rounded-lg border border-sky-400/25 bg-primary/15 text-accent">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-foreground">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{desc}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 metal-card-featured rounded-2xl p-10 text-center">
          <Sparkles className="mx-auto size-8 text-accent" aria-hidden="true" />
          <h2 className="mt-4 font-display text-3xl font-bold text-foreground">
            Comprove o desempenho 4K na sua própria tela
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">
            Solicite o teste grátis pelo WhatsApp sem informar cartão de crédito e avalie a troca rápida de canais na sua Smart TV Samsung.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Benefícios IPTV Samsung"
              label="Solicitar Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinar IPTV Samsung Benefícios"
              label="Assinar Agora"
              variant="primary"
              size="lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
