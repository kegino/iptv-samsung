import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Cpu,
  Monitor,
  CalendarClock,
  AppWindow,
  Volume2,
  Camera,
  Download,
  KeyRound,
  Tv,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Clock
        } from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";

const TITLE = "IPTV Samsung — 4K Nativo na sua Smart TV Tizen OS sem Travar";
const DESCRIPTION =
  "IPTV para Smart TV Samsung (Tizen OS, Crystal UHD, QLED, Neo QLED e OLED). 35.000+ canais, filmes, séries e futebol em 4K H265 sem TV Box. Teste grátis pelo WhatsApp.";

const TIZEN_SPECS = [
  {
    icon: Cpu,
    code: "OS-01",
    title: "Tizen OS Nativo",
    desc: "Estrutura calibrada para processadores Crystal 4K e Neural Quantum, com zapping instantâneo direto pelo controle remoto."
        },
  {
    icon: Monitor,
    code: "VID-02",
    title: "HDR / 4K H265 (HEVC)",
    desc: "Decodificação por hardware H265 com nitidez UHD real e até 40% menos consumo de banda mesmo em horários de pico."
        },
  {
    icon: CalendarClock,
    code: "EPG-03",
    title: "EPG Integrado",
    desc: "Guia eletrônico de programação atualizado no fuso de Brasília, exibindo o programa atual, sinopse e o próximo horário."
        },
  {
    icon: AppWindow,
    code: "APP-04",
    title: "Apps da Samsung Store",
    desc: "Compatível com SmartOne IPTV, IBO Player, Bob Player, DuplexPlay e Smarters — baixados direto da loja oficial Samsung Apps."
        },
  {
    icon: Volume2,
    code: "AUD-05",
    title: "Áudio Dolby & Stereo",
    desc: "Faixas dubladas em português, áudio original com legendas e alta fidelidade para soundbars Samsung Q-Series."
        },
  {
    icon: Camera,
    code: "SUP-06",
    title: "Suporte Guiado por Foto",
    desc: "Envie uma foto da tela da sua TV no WhatsApp e nossa equipe vincula a lista remotamente com você passo a passo."
        },
];

const SUPPORTED_LINES = [
  "Samsung Crystal UHD (séries AU, BU, CU, DU e 2026)",
  "Samsung QLED 4K & Neo QLED Mini LED",
  "Samsung OLED S90 / S95 & The Frame",
  "Smart TVs Samsung 2018 a 2026 (séries NU, RU, TU e superiores)",
];

const STORE_STEPS = [
  {
    step: "PASSO 01",
    icon: Download,
    title: "Baixe o player na loja Samsung Apps",
    desc: "Aperte o botão Home no controle remoto, abra a loja oficial da Samsung e instale o reprodutor recomendado para o modelo da sua TV."
        },
  {
    step: "PASSO 02",
    icon: KeyRound,
    title: "Receba seu acesso M3U/Xtream no WhatsApp",
    desc: "Nossa equipe envia suas credenciais ou vincula a lista remotamente pelo código MAC do app em menos de 3 minutos."
        },
  {
    step: "PASSO 03",
    icon: Tv,
    title: "Curta 35.000+ canais em 4K na tela da sua TV",
    desc: "Recarregue o aplicativo e aproveite futebol ao vivo, filmes em lançamento, séries e canais 4K sem travamentos."
        },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp"
        }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchpriority: "high" } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "IPTV Samsung — Assinatura 4K para Smart TV Tizen OS",
          category: "Streaming IPTV para Smart TV Samsung",
          brand: { "@type": "Brand", name: "IPTV Samsung" },
          description: DESCRIPTION,
          image: `${SITE_URL}/og-image.webp`,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            reviewCount: "10480",
            bestRating: "5",
            worstRating: "1",
          },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "BRL",
            lowPrice: "35",
            highPrice: "300",
            offerCount: PLANS.length,
            url: `${SITE_URL}/planos`,
            availability: "https://schema.org/InStock",
            offers: PLANS.map((p) => ({
              "@type": "Offer",
              name: `IPTV Samsung ${p.name}`,
              price: p.price.replace(/[^\d]/g, ""),
              priceCurrency: "BRL",
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock"
        }))
        }
        })
        },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a }
        }))
        })
        },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Guias técnicos IPTV Samsung",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title
        }))
        })
        },
    ]
        }),
  component: Index
        });

function Index() {
  return (
    <>
      {/* 1. OLED Hardware Showcase Hero */}
      <Hero />

      {/* 2. 2-Column Tizen Compatibility Matrix */}
      <section className="relative py-20 sm:py-28 tech-grid-bg">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left sticky summary */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="inline-flex items-center gap-2 rounded-md border border-sky-400/25 bg-sky-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                <span>Matriz de Compatibilidade Tizen</span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl leading-[1.12]">
                Compatível com todas as Smart TVs Samsung{" "}
                <span className="gradient-text">2018 a 2026</span>
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-400">
                Esqueça TV Box, controles paralelos e cabos HDMI sobrando no rack. Nossa lista roda de forma nativa direto pela loja oficial Samsung Apps, aproveitando o poder de imagem do seu painel.
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                {SUPPORTED_LINES.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <WhatsAppButton
                  keyword="Compatibilidade IPTV Samsung Tizen"
                  label="Testar na Minha TV"
                  variant="whatsapp"
                  size="md"
                />
                <Link
                  to="/beneficios"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-sky-400/20 bg-[#0D1526] px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-sky-400/45 hover:text-foreground"
                >
                  Ver especificações <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right: 6 sharp-bordered metallic spec tiles */}
            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
              {TIZEN_SPECS.map(({ icon: Icon, code, title, desc }) => (
                <article
                  key={title}
                  className="metal-card group rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/45"
                >
                  <div className="flex items-center justify-between">
                    <div className="grid size-10 place-items-center rounded-lg border border-sky-400/30 bg-primary/15 text-accent group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[11px] font-semibold tracking-widest text-slate-500">
                      {code}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Sleek 4-Column Metallic Plan Deck */}
      <section id="planos" className="py-20 sm:py-28 border-t border-sky-400/15 bg-[#040812]">
        <div className="container-page">
          <SectionHeading
            eyebrow="Planos IPTV Samsung"
            title={
              <>
                Escolha seu plano <span className="gradient-text">4K sem fidelidade</span>
              </>
            }
            description="Todos os planos liberam o catálogo completo com 35.000+ canais, filmes, séries e esportes no Tizen OS. Quanto maior o período, maior a economia."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/planos"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
            >
              Comparar planos e formas de pagamento <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Samsung Store 3-Step Visual Guide */}
      <section className="py-20 sm:py-28 border-t border-sky-400/15">
        <div className="container-page">
          <SectionHeading
            eyebrow="Guia Samsung Apps"
            title={
              <>
                Ative na sua Smart TV em <span className="gradient-text">3 passos diretos</span>
              </>
            }
            description="Sem visita técnica e sem precisar digitar códigos complexos. Acompanhamos cada etapa junto com você no WhatsApp."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {STORE_STEPS.map(({ step, icon: Icon, title, desc }) => (
              <article
                key={step}
                className="metal-card relative rounded-xl p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-sky-400/15 pb-4">
                    <span className="font-mono text-xs font-bold tracking-[0.18em] text-accent">
                      {step}
                    </span>
                    <div className="grid size-9 place-items-center rounded-lg bg-sky-400/10 text-accent border border-sky-400/25">
                      <Icon className="size-4.5" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-foreground leading-snug">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/como-funciona"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
            >
              Ver tutorial completo passo a passo <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Sleek Radial Sapphire Glow CTA Block */}
      <section className="py-16 sm:py-24 border-t border-sky-400/15">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-2xl border border-sky-400/35 bg-[#081124] p-8 text-center sm:p-14 shadow-[0_0_60px_-18px_rgba(29,99,255,0.55)]">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 0%, rgba(29, 99, 255, 0.35) 0%, rgba(56, 189, 248, 0.12) 38%, transparent 72%)"
        }}
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-2xl">
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Teste sem compromisso
              </div>

              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                Valide o 4K real na tela da sua{" "}
                <span className="gradient-text">TV Samsung agora</span>
              </h2>

              <p className="mt-4 text-base text-slate-300 sm:text-lg">
                Receba acesso de teste grátis pelo WhatsApp, confira a estabilidade em jogos ao vivo e só assine depois de aprovar a imagem na sua sala.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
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
          </div>
        </div>
      </section>

      {/* 6. Featured Samsung Technical Guides */}
      <section className="py-16 sm:py-24 border-t border-sky-400/15 bg-[#040812]">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Base de Conhecimento"
              title={
                <>
                  Guias práticos para <span className="gradient-text">Smart TV Samsung</span>
                </>
              }
              center={false}
            />
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
            >
              Ver todos os artigos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {POSTS.slice(0, 3).map((post) => (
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
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                    {post.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-foreground group-hover:text-accent transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm text-slate-400">
                    {post.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                    <Clock className="size-3.5 text-accent" aria-hidden="true" />
                    <span>{post.readTime} de leitura</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Tech-Styled FAQ Accordion */}
      <section className="py-20 sm:py-28 border-t border-sky-400/15">
        <div className="container-page">
          <SectionHeading
            eyebrow="FAQ Técnico"
            title={
              <>
                Dúvidas frequentes sobre <span className="gradient-text">IPTV Samsung</span>
              </>
            }
            description="Respostas diretas sobre instalação no Tizen OS, apps da Samsung Store, velocidade de internet e suporte."
          />

          <div className="mt-12">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-slate-400">
              Precisa de ajuda com o modelo exato da sua TV?{" "}
              <Link to="/faq" className="font-semibold text-accent hover:underline">
                Ver todas as perguntas
              </Link>{" "}
              ou{" "}
              <Link to="/contato" className="font-semibold text-accent hover:underline">
                falar com o suporte técnico
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
