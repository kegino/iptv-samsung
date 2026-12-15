import { Link } from "@tanstack/react-router";
import { WhatsAppButton } from "./WhatsAppButton";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-sky-400/15 bg-[#03060E]">
      <div className="container-page py-16 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link to="/" className="inline-flex items-center gap-2.5 font-display text-lg font-bold">
            <img
              src="/logo.webp"
              alt="Logotipo IPTV Samsung"
              title="IPTV Samsung"
              width={36}
              height={36}
              loading="lazy"
              decoding="async"
              className="size-9 rounded-lg ring-sky-400/35 transition-transform duration-200 hover:scale-105 drop-shadow-sm"
            />
            <span>
              IPTV <span className="text-accent uppercase text-sm tracking-wider">Samsung</span>
            </span>
          </Link>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
            IPTV Samsung entrega 4K nativo na sua Smart TV Tizen OS — Crystal UHD, QLED, Neo QLED e OLED — com 35.000+ canais, filmes, séries, esportes sem travar e instalação guiada pelo WhatsApp.
          </p>

          <p className="mt-3 text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
            Tizen OS • H265 4K • M3U • Xtream • HLS • Suporte {WHATSAPP_DISPLAY}
          </p>

          <div className="mt-6">
            <WhatsAppButton
              keyword="IPTV Samsung"
              label="Suporte no WhatsApp"
              variant="whatsapp"
              size="sm"
            />
          </div>
        </div>

        <div>
          <h2 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Navegação
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
            <li><Link to="/planos" className="hover:text-foreground transition-colors">Planos IPTV Samsung</Link></li>
            <li><Link to="/beneficios" className="hover:text-foreground transition-colors">Benefícios Tizen 4K</Link></li>
            <li><Link to="/como-funciona" className="hover:text-foreground transition-colors">Como Instalar na TV</Link></li>
            <li><Link to="/teste" className="hover:text-foreground transition-colors">Teste Grátis Samsung</Link></li>
            <li><Link to="/blog" className="hover:text-foreground transition-colors">Guias e Tutoriais</Link></li>
            <li><Link to="/faq" className="hover:text-foreground transition-colors">Perguntas Frequentes</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Institucional
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
            <li><Link to="/contato" className="hover:text-foreground transition-colors">Fale Conosco</Link></li>
            <li><Link to="/politica-de-privacidade" className="hover:text-foreground transition-colors">Política de Privacidade</Link></li>
            <li><Link to="/termos-de-uso" className="hover:text-foreground transition-colors">Termos de Uso</Link></li>
            <li><a href="/sitemap.xml" className="hover:text-foreground transition-colors">Mapa do Site</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-sky-400/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-xs text-slate-400 sm:flex-row">
          <span>© {year} IPTV Samsung. Todos os direitos reservados.</span>
          <span>Compatível com Smart TVs Samsung 2018–2026 • Atendimento diário no Brasil</span>
        </div>
      </div>
    </footer>
  );
}
