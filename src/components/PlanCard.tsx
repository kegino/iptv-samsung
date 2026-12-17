import { Check, Sparkles } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export interface Plan {
  id: string;
  name: string;
  price: string;
  perMonth: string;
  period: string;
  keyword: string;
  featured?: boolean;
  badge?: string;
}

export const PLAN_FEATURES = [
  "35.000+ Canais ao vivo",
  "Filmes e Séries 4K atualizados",
  "Qualidade 4K, Full HD, HD, SD",
  "Futebol, Esportes e Pay-Per-View",
  "Desenhos e categoria Kids",
  "Adulto (+18) opcional com senha",
  "Conteúdos Legendados e Dublados",
  "Servidores H265 sem travamentos",
  "M3U, MAG, HLS, MPEGTS e RTMP",
  "Instalação guiada p/ Samsung Tizen",
];

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    price: "R$35",
    perMonth: "R$35,00 / mês",
    period: "1 mês de acesso completo",
    keyword: "Plano Mensal IPTV Samsung",
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: "R$100",
    perMonth: "R$30,00 / mês",
    period: "3 meses de acesso completo",
    keyword: "Plano Trimestral IPTV Samsung",
  },
  {
    id: "semestral",
    name: "Semestral",
    price: "R$170",
    perMonth: "R$28,33 / mês",
    period: "6 meses de acesso completo",
    keyword: "Plano Semestral IPTV Samsung",
  },
  {
    id: "anual",
    name: "Anual",
    price: "R$300",
    perMonth: "R$25,00 / mês • Economia de R$120",
    period: "12 meses de acesso completo",
    keyword: "Plano Anual IPTV Samsung",
    featured: true,
    badge: "Melhor Custo-Benefício",
  },
];

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-xl p-6 transition-all duration-300 hover:-translate-y-1",
        plan.featured
          ? "metal-card-featured"
          : "metal-card hover:border-sky-400/40",
      )}
    >
      {plan.badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-sky-300/50 bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-primary-foreground shadow-[0_0_24px_-4px_rgba(29,99,255,0.85)]">
          <Sparkles className="size-3" aria-hidden="true" />
          {plan.badge}
        </span>
      )}

      <header className="border-b border-sky-400/15 pb-5">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-bold uppercase tracking-wider text-foreground">
            {plan.name}
          </h3>
          <span
            className={cn(
              "rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest",
              plan.featured
                ? "bg-accent/20 text-accent border border-accent/35"
                : "bg-sky-400/10 text-slate-300 border border-sky-400/15",
            )}
          >
            4K H265
          </span>
        </div>

        <div className="mt-4 flex items-baseline gap-1.5">
          <span className="font-display text-5xl font-bold tracking-tight text-foreground">
            {plan.price}
          </span>
        </div>
        <p className="mt-1.5 text-xs font-medium text-accent">{plan.perMonth}</p>
        <p className="mt-1 text-xs text-slate-400">{plan.period}</p>
      </header>

      <ul className="mt-5 flex-1 space-y-2.5 text-sm">
        {PLAN_FEATURES.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded bg-sky-400/15 text-accent">
              <Check className="size-3" aria-hidden="true" />
            </span>
            <span className="text-slate-300 leading-snug">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-2 pt-4 border-t border-sky-400/10">
        <WhatsAppButton
          href={CHECKOUT_URL}
          keyword={plan.keyword}
          label="Assinar Agora"
          variant={plan.featured ? "primary" : "whatsapp"}
          size="md"
        />
        <WhatsAppButton
          keyword={`Teste Grátis ${plan.name} IPTV Samsung`}
          label="Fazer Teste Grátis"
          variant="ghost"
          size="sm"
        />
      </div>
    </article>
  );
}
