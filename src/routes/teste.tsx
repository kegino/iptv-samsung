import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Tv } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Teste Grátis IPTV Samsung — Liberação Imediata no WhatsApp";
const DESCRIPTION =
  "Solicite seu teste grátis do IPTV Samsung para Smart TV Tizen OS, Crystal UHD, QLED e OLED. 35.000+ canais, filmes e futebol em 4K sem cartão de crédito.";

const INCLUDES = [
  "Liberação rápida direto no WhatsApp sem pedir cartão",
  "Acesso ao catálogo completo com 35.000+ canais ao vivo",
  "Filmes e séries em 4K UHD, Full HD e HD com áudio dublado e legendado",
  "Futebol, UFC, F1, NBA e eventos esportivos ao vivo",
  "Instalação guiada por foto nos apps da loja Samsung Apps",
  "Compatível também com Android, iPhone, PC, Fire Stick e TV Box",
];

export const Route = createFileRoute("/teste")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/teste" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Teste Grátis", item: `${SITE_URL}/teste` },
          ],
        }),
      },
    ],
  }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
      </div>

      <section className="container-page pb-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Teste Grátis Samsung"
              title={
                <>
                  Teste o IPTV Samsung na sua TV{" "}
                  <span className="gradient-text">antes de assinar</span>
                </>
              }
              description="Nada substitui ver a imagem 4K rodando ao vivo na tela da sua sala. Peça seu acesso de avaliação gratuita e confira nossa estabilidade."
              center={false}
            />

            <ul className="mt-8 space-y-3">
              {INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-300 sm:text-base">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                keyword="Teste Grátis IPTV Samsung"
                label="Solicitar Teste Grátis"
                variant="whatsapp"
                size="lg"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura IPTV Samsung"
                label="Assinar Agora"
                variant="primary"
                size="lg"
              />
            </div>
          </div>

          <aside className="metal-card-featured rounded-2xl p-8 sm:p-10">
            <div className="flex items-center gap-3">
              <div className="grid size-11 place-items-center rounded-xl border border-sky-400/35 bg-primary/20 text-accent">
                <Tv className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                  Protocolo de Ativação
                </p>
                <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                  3 passos para testar agora
                </h2>
              </div>
            </div>

            <ol className="mt-7 space-y-5 text-sm leading-relaxed text-slate-300">
              <li className="flex gap-3.5">
                <span className="font-mono text-sm font-bold text-accent">01</span>
                <span>
                  Clique em <strong className="text-foreground">"Solicitar Teste Grátis"</strong> e informe o modelo ou ano aproximado da sua Smart TV Samsung.
                </span>
              </li>
              <li className="flex gap-3.5">
                <span className="font-mono text-sm font-bold text-accent">02</span>
                <span>
                  Nosso atendente indica o aplicativo mais leve na loja Samsung Apps e recebe a foto do código da sua tela.
                </span>
              </li>
              <li className="flex gap-3.5">
                <span className="font-mono text-sm font-bold text-accent">03</span>
                <span>
                  Sua lista de teste entra no ar na hora para você avaliar canais em 4K, futebol ao vivo e catálogo de filmes e séries.
                </span>
              </li>
            </ol>
          </aside>
        </div>
      </section>
    </div>
  );
}
