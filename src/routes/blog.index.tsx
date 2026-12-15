import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { POSTS } from "@/content/posts";

const TITLE = "Blog IPTV Samsung — Tutoriais Tizen OS, Apps 2026 e Dicas 4K";
const DESCRIPTION =
  "Guias práticos e atualizados para donos de Smart TV Samsung: como instalar IPTV no Tizen OS, melhores aplicativos da Samsung Store, calibração 4K HDR e soluções de rede.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/blog" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Artigos e Tutoriais IPTV Samsung",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <div className="pt-20">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Blog" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Blog Técnico"
          title={
            <>
              Guias e tutoriais para{" "}
              <span className="gradient-text">Smart TV Samsung</span>
            </>
          }
          description="Conteúdo direto ao ponto para instalar, configurar HDR 4K, escolher o melhor player da Samsung Apps e manter seu streaming sem travamentos."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((post) => (
            <Link
              key={post.slug}
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="group metal-card flex flex-col overflow-hidden rounded-xl transition-all hover:-translate-y-1 hover:border-sky-400/45"
            >
              <div className="aspect-[16/9] overflow-hidden bg-[#081020]">
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  title={post.title}
                  loading="lazy"
                  decoding="async"
                  width={1200}
                  height={675}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                  {post.category}
                </span>
                <h2 className="mt-2 font-display text-lg font-bold leading-snug text-foreground group-hover:text-accent transition-colors">
                  {post.title}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400 line-clamp-3">
                  {post.description}
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-sky-400/10 pt-4 text-xs text-slate-500">
                  <span>{new Date(`${post.date}T12:00:00Z`).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
                  <span aria-hidden="true">•</span>
                  <span className="flex items-center gap-1 text-slate-400">
                    <Clock className="size-3.5 text-accent" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
