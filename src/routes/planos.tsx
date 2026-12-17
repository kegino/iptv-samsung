import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Zap, CreditCard } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Planos IPTV Samsung — Assinatura 4K a partir de R$35/mês";
const DESCRIPTION =
  "Confira os planos IPTV Samsung para Smart TV Tizen OS: Mensal R$35, Trimestral R$100, Semestral R$170 e Anual R$300. 35.000+ canais, 4K H265, filmes, séries e futebol.";

const GUARANTEES = [
  {
    icon: Zap,
    title: "Liberação em minutos",
    desc: "Pagamento via Pix ou cartão libera seu acesso imediatamente no WhatsApp com ajuda na instalação.",
  },
  {
    icon: ShieldCheck,
    title: "Zero fidelidade",
    desc: "Sem multa, sem contrato amarrado e sem cobrança automática indesejada no cartão.",
  },
  {
    icon: CreditCard,
    title: "Checkout protegido",
    desc: "Aceitamos Pix instantâneo, cartão de crédito e boleto em ambiente oficial criptografado.",
  },
];

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/planos" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Planos IPTV Samsung",
          url: `${SITE_URL}/planos`,
          itemListElement: PLANS.map((p, i) => ({
            "@type": "Offer",
            position: i + 1,
            name: `IPTV Samsung ${p.name}`,
            price: p.price.replace(/[^\d]/g, ""),
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/planos`,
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
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Planos IPTV Samsung"
          title={
            <>
              Planos 4K para <span className="gradient-text">Smart TV Samsung</span>
            </>
          }
          description="O catálogo de 35.000+ canais, filmes, séries e futebol é completo em todos os planos — você escolhe apenas o período e quanto quer economizar."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {GUARANTEES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="metal-card rounded-xl p-6">
              <div className="grid size-10 place-items-center rounded-lg border border-sky-400/25 bg-primary/15 text-accent">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-foreground">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 metal-card-featured rounded-2xl p-8 text-center sm:p-12">
          <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
            Quer validar na sua TV Samsung antes de escolher o plano?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
            Peça um teste grátis pelo WhatsApp ou fale com nossa equipe para conferir qual período oferece o melhor custo para sua casa.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis Planos IPTV Samsung"
              label="Fazer Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinatura Planos IPTV Samsung"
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
