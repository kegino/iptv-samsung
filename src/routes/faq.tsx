import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FULL_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const TITLE = "FAQ IPTV Samsung — Perguntas Frequentes sobre Tizen OS e 4K";
const DESCRIPTION =
  "Tire suas dúvidas sobre o IPTV Samsung: aplicativos na loja Samsung Apps, velocidade de internet para 4K H265, TVs antigas, pagamento, teste grátis e suporte.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/faq" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FULL_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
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
            { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_URL}/faq` },
          ],
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "FAQ" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Central de Ajuda"
          title={
            <>
              Perguntas frequentes sobre{" "}
              <span className="gradient-text">IPTV Samsung</span>
            </>
          }
          description="Tudo o que você precisa saber antes de instalar na sua Smart TV Samsung Crystal UHD, QLED, Neo QLED, OLED ou séries anteriores."
        />

        <div className="mt-12">
          <FaqAccordion items={FULL_FAQ} />
        </div>

        <div className="mt-14 text-center">
          <WhatsAppButton
            keyword="Dúvidas Técnicas IPTV Samsung"
            label="Falar com Especialista no WhatsApp"
            variant="whatsapp"
            size="lg"
          />
        </div>
      </section>
    </div>
  );
}
