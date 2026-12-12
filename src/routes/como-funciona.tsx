import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Como Funciona o IPTV Samsung — Instalação na Smart TV Tizen";
const DESCRIPTION =
  "Passo a passo de como instalar e ativar o IPTV Samsung na sua Smart TV Tizen OS pela loja Samsung Apps em menos de 5 minutos, com suporte guiado no WhatsApp.";

const STEPS = [
  {
    n: "01",
    t: "Verifique sua Smart TV Samsung",
    d: "Conecte a TV à internet (cabo Ethernet ou Wi-Fi 5 GHz) e confirme que você consegue abrir a loja Samsung Apps pelo botão Home.",
  },
  {
    n: "02",
    t: "Peça o teste ou escolha seu plano",
    d: "Chame nossa equipe no WhatsApp informando o modelo da TV para liberar o teste grátis ou assinar direto pelo checkout oficial.",
  },
  {
    n: "03",
    t: "Baixe o player recomendado",
    d: "Na loja oficial Samsung Apps, instale o reprodutor indicado pelo nosso técnico (como SmartOne IPTV, IBO Player, Bob Player ou Smarters).",
  },
  {
    n: "04",
    t: "Envie a foto da tela do app",
    d: "Abra o aplicativo na TV e envie uma foto do código MAC/chave exibido na tela — assim você não precisa digitar links longos no controle.",
  },
  {
    n: "05",
    t: "Ativação remota instantânea",
    d: "Nosso suporte vincula sua lista M3U / Xtream Codes remotamente com 35.000+ canais, filmes, séries, esportes e guia EPG.",
  },
  {
    n: "06",
    t: "Assista em 4K com suporte diário",
    d: "Reinicie o app, escolha seu canal ou filme favorito em 4K H265 e conte com nosso atendimento no WhatsApp sempre que precisar.",
  },
];

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/como-funciona" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Como instalar e ativar IPTV na Smart TV Samsung Tizen OS",
          step: STEPS.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.t,
            text: s.d,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Como Funciona",
              item: `${SITE_URL}/como-funciona`,
            },
          ],
        }),
      },
    ],
  }),
  component: ComoFuncionaPage,
});

function ComoFuncionaPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Tutorial Tizen OS"
          title={
            <>
              Da loja Samsung Apps ao 4K em{" "}
              <span className="gradient-text">poucos minutos</span>
            </>
          }
          description="Processo 100% acompanhado pelo WhatsApp. Mesmo que seja sua primeira vez configurando IPTV na Smart TV Samsung, deixamos tudo pronto com você."
        />

        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="metal-card rounded-xl p-7">
              <span className="font-mono text-2xl font-bold text-accent">{s.n}</span>
              <h2 className="mt-3 font-display text-xl font-bold text-foreground">{s.t}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{s.d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppButton
            keyword="Ajuda Instalação IPTV Samsung"
            label="Instalar com Suporte Agora"
            variant="whatsapp"
            size="lg"
          />
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinatura IPTV Samsung Como Funciona"
            label="Assinar Agora"
            variant="primary"
            size="lg"
          />
        </div>
      </section>
    </div>
  );
}
