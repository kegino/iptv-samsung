import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = "Termos de Uso — IPTV Samsung";
const DESCRIPTION =
  "Termos de Uso do serviço IPTV Samsung: condições de contratação, compatibilidade, uso responsável das credenciais e suporte técnico.";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/termos-de-uso" }),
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
              name: "Termos de Uso",
              item: `${SITE_URL}/termos-de-uso`,
            },
          ],
        }),
      },
    ],
  }),
  component: TermosPage,
});

function TermosPage() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Termos de Uso" }]} />
      </div>

      <article className="container-page pb-20 mx-auto max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-foreground sm:text-5xl">
          Termos de Uso
        </h1>
        <p className="mt-3 text-sm text-slate-400">Última atualização: 10 de abril de 2026</p>

        <div className="mt-8 space-y-6 text-slate-300 leading-relaxed">
          <section className="metal-card rounded-xl p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              1. Aceitação das condições
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">
              Ao solicitar teste grátis ou contratar qualquer plano do IPTV Samsung, o usuário declara ter lido e aceitado integralmente estes Termos de Uso e nossa Política de Privacidade.
            </p>
          </section>

          <section className="metal-card rounded-xl p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              2. Objeto e compatibilidade
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">
              O serviço consiste no fornecimento de credenciais de acesso a servidores de streaming IPTV compatíveis com Smart TVs Samsung (Tizen OS) e dispositivos adicionais via protocolos M3U, Xtream Codes, HLS, MPEGTS e RTMP, durante a vigência do plano contratado.
            </p>
          </section>

          <section className="metal-card rounded-xl p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              3. Uso pessoal e intransferível
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">
              As credenciais fornecidas são de uso individual conforme o número de conexões simultâneas contratado. O compartilhamento indevido de acessos pode ocasionar bloqueio temporário ou suspensão do login.
            </p>
          </section>

          <section className="metal-card rounded-xl p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              4. Pagamento, teste prévio e renovação
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">
              Disponibilizamos teste gratuito antes da contratação para validação de compatibilidade e qualidade na TV do cliente. A renovação não é automática e depende de nova solicitação ao término do ciclo escolhido.
            </p>
          </section>

          <section className="metal-card rounded-xl p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              5. Aplicativos de terceiros
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">
              Eventuais taxas de licença cobradas por desenvolvedores independentes de players disponíveis na loja Samsung Apps (como SmartOne IPTV ou IBO Player) pertencem exclusivamente aos respectivos fabricantes dos aplicativos.
            </p>
          </section>

          <section className="metal-card rounded-xl p-6">
            <h2 className="font-display text-xl font-bold text-foreground">
              6. Atualizações dos termos
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">
              Estes termos podem ser atualizados a qualquer momento para refletir melhorias técnicas ou legais, passando a vigorar a partir de sua publicação nesta página.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
