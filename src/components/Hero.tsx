import { Star, ShieldCheck, Cpu, Radio, Clock } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const SAMSUNG_MODELS = ["Tizen OS", "Crystal UHD", "QLED", "Neo QLED", "OLED"];

const TELEMETRY = [
  { icon: Cpu, label: "H265 4K Nativo" },
  { icon: Radio, label: "35.000+ Canais e VOD" },
  { icon: Clock, label: "Ativação em 3 min" },
  { icon: ShieldCheck, label: "Sem TV Box" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-16 border-b border-sky-400/15">
      <img
        src={heroBg}
        alt="Smart TV Samsung 4K OLED e QLED exibindo streaming IPTV Samsung em alta definição"
        title="IPTV Samsung — 4K Nativo para Smart TV Samsung Tizen OS"
        width={1920}
        height={1080}
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-45"
      />

      {/* Precision OLED dark vignette + top sapphire ambient radial glow */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 75% 50% at 50% 0%, rgba(29, 99, 255, 0.32) 0%, rgba(56, 189, 248, 0.08) 38%, transparent 72%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#050914]/80 via-[#050914]/70 to-[#050914]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#050914]/85 via-transparent to-[#050914]/85"
        aria-hidden="true"
      />

      <div className="container-page relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-20 text-center sm:py-28">
        {/* Sleek model compatibility ticker pills */}
        <div
          className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-sky-400/25 bg-[#0D1526]/85 px-3 py-1.5 backdrop-blur-md shadow-[0_0_24px_-8px_rgba(56,189,248,0.4)]"
          aria-label="Modelos Samsung compatíveis"
        >
          <span className="inline-flex items-center gap-1.5 pr-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
            <span className="size-2 rounded-full bg-whatsapp animate-pulse" aria-hidden="true" />
            Compatível
          </span>
          {SAMSUNG_MODELS.map((model, idx) => (
            <span key={model} className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200">
              {idx > 0 && <span className="text-sky-400/40" aria-hidden="true">•</span>}
              <span>{model}</span>
            </span>
          ))}
        </div>

        {/* Crisp geometric H1 */}
        <h1 className="mt-7 max-w-4xl font-display text-4xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-6xl lg:text-[4.25rem]">
          IPTV Samsung —{" "}
          <span className="gradient-text">4K Nativo</span>
          <span className="block text-foreground">na sua Smart TV</span>
        </h1>

        {/* Concise AIDA subheadline */}
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          Libere mais de <strong className="text-foreground">35.000 canais ao vivo, filmes, séries e futebol em 4K</strong> direto na loja Samsung Apps do Tizen OS — sem TV Box, sem cabos e sem travamentos. Ativação guiada pelo WhatsApp com planos a partir de <strong className="text-accent">R$35/mês</strong>.
        </p>

        {/* Dual CTAs */}
        <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <WhatsAppButton
            keyword="Teste Grátis IPTV Samsung"
            label="Fazer Teste Grátis"
            variant="whatsapp"
            size="lg"
            className="w-full sm:w-auto"
          />
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinatura IPTV Samsung"
            label="Assinar Agora"
            variant="primary"
            size="lg"
            className="w-full sm:w-auto"
          />
        </div>

        {/* 4.9/5 Verified Rating Bar */}
        <div className="mt-9 inline-flex flex-col items-center gap-2 rounded-xl border border-sky-400/20 bg-[#0D1526]/80 px-5 py-3 backdrop-blur-md sm:flex-row sm:gap-4">
          <div className="flex items-center gap-1" aria-label="Avaliação verificada 4,9 de 5 estrelas">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-4 fill-accent text-accent" aria-hidden="true" />
            ))}
            <span className="ml-1.5 font-display text-sm font-bold text-foreground">4,9/5</span>
          </div>
          <span className="hidden h-4 w-px bg-sky-400/25 sm:block" aria-hidden="true" />
          <p className="text-xs text-slate-300 sm:text-sm">
            Mais de <strong className="text-foreground">11.300 Smart TVs Samsung</strong> ativadas no Brasil
          </p>
        </div>

        {/* Hardware Telemetry Bar */}
        <div className="mt-10 grid w-full max-w-3xl grid-cols-2 gap-2.5 sm:grid-cols-4">
          {TELEMETRY.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center justify-center gap-2 rounded-lg border border-sky-400/15 bg-[#080F1F]/80 px-3 py-2.5 text-xs font-medium text-slate-300"
            >
              <Icon className="size-4 shrink-0 text-accent" aria-hidden="true" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
