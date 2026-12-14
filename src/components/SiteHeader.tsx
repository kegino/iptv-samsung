import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/planos", label: "Planos" },
  { to: "/beneficios", label: "Benefícios" },
  { to: "/como-funciona", label: "Como Funciona" },
  { to: "/teste", label: "Teste Grátis" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "border-sky-400/15 bg-[#050914]/90 backdrop-blur-xl shadow-[0_8px_30px_-16px_rgba(0,0,0,0.9)]"
          : "border-sky-400/10 bg-[#050914]/80 backdrop-blur-xl",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-foreground"
          aria-label="IPTV Samsung — Página inicial"
        >
          <img
            src="/logo.webp"
            alt="Logotipo IPTV Samsung"
            title="IPTV Samsung — 4K Nativo Tizen OS"
            width={34}
            height={34}
            decoding="async"
            className="size-8.5 rounded-lg ring-sky-400/35 shadow-[0_0_16px_-2px_rgba(29,99,255,0.65)] transition-transform duration-200 hover:scale-105 drop-shadow-sm"
          />
          <span className="flex items-center gap-1.5">
            <span className="tracking-tight text-foreground">IPTV</span>
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">Samsung</span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-0.5">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-md px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 transition-colors hover:text-foreground hover:bg-sky-400/5"
              activeProps={{
                className: "text-accent bg-sky-400/10 border border-sky-400/20",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinatura IPTV Samsung"
            label="Assinar Agora"
            variant="primary"
            size="sm"
          />
        </div>

        <button
          type="button"
          aria-label={open ? "Fechar menu de navegação" : "Abrir menu de navegação"}
          aria-expanded={open}
          className="lg:hidden inline-flex size-10 items-center justify-center rounded-lg border border-sky-400/20 bg-[#0D1526] text-foreground hover:border-sky-400/40"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-sky-400/15 bg-[#050914]/95 backdrop-blur-xl">
          <nav aria-label="Menu móvel" className="container-page py-4 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3.5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-300 hover:bg-sky-400/10 hover:text-foreground"
                activeProps={{
                  className: "text-accent bg-sky-400/10 border border-sky-400/20",
                }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <WhatsAppButton
                keyword="Teste Grátis IPTV Samsung"
                label="Fazer Teste Grátis"
                variant="whatsapp"
                size="sm"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura IPTV Samsung"
                label="Assinar Agora"
                variant="primary"
                size="sm"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
