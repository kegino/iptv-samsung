import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const TITLE = "Política de Privacidade — IPTV Samsung";
const DESCRIPTION =
  "Política de Privacidade do site IPTV Samsung: transparência no tratamento de dados pessoais em conformidade com a LGPD.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/politica-de-privacidade",
    }),
    scripts: [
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
              name: "Política de Privacidade",
              item: `${SITE_URL}/politica-de-privacidade`,
            },
          ],
        }),
      },
    ],
  }),
  component: PoliticaPage,
});

function PoliticaPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Política de Privacidade" }]} />
      </div>

      <article className="container-page pb-20 mx-auto max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-foreground sm:text-5xl">
          Política de Privacidade
        </h1>
        <p className="mt-3 text-sm text-slate-400">Última atualização: 10 de abril de 2026</p>

        <div className="mt-8 space-y-6 text-slate-300 leading-relaxed">
          <section className="metal-card rounded-xl p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              1. Dados coletados
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">
              Coletamos exclusivamente as informações necessárias para ativação e suporte da sua assinatura IPTV Samsung: nome, número de WhatsApp, modelo aproximado da Smart TV (quando informado para fins de compatibilidade) e confirmação de pagamento gerada pelo gateway oficial. Dados bancários ou de cartão nunca ficam armazenados em nossos servidores.
            </p>
          </section>

          <section className="metal-card rounded-xl p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              2. Finalidade do uso
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">
              As informações são utilizadas estritamente para envio de credenciais, suporte técnico na instalação em TVs Samsung Tizen OS, avisos operacionais e renovação solicitada pelo cliente. Não vendemos nem compartilhamos seus dados com terceiros para fins publicitários.
            </p>
          </section>

          <section className="metal-card rounded-xl p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              3. Cookies e métricas
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">
              Utilizamos cookies essenciais de navegação e telemetria agregada e anônima de desempenho para aprimorar a velocidade e a estabilidade das páginas do portal.
            </p>
          </section>

          <section className="metal-card rounded-xl p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              4. Direitos do titular (LGPD)
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">
              Conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar confirmação de tratamento, correção ou exclusão dos seus dados a qualquer momento pelo nosso atendimento oficial.
            </p>
          </section>

          <section className="metal-card rounded-xl p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              5. Canal de contato
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">
              Para solicitações relacionadas à privacidade, entre em contato com a equipe IPTV Samsung pelo WhatsApp {WHATSAPP_DISPLAY}.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
