import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
import { rewriteAttendantUrl, useAttendant } from "@/lib/attendant";
import { cn } from "@/lib/utils";

interface Props {
  href?: string;
  keyword?: string;
  label: string;
  variant?: "primary" | "secondary" | "whatsapp" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 font-display font-semibold tracking-tight rounded-lg transition-all duration-200 will-change-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants = {
  primary:
    "bg-primary text-primary-foreground border border-sky-400/40 sapphire-glow-btn hover:bg-[#2a6eff] hover:border-sky-300/60",
  secondary:
    "bg-[#0D1526] text-foreground border border-sky-400/25 hover:border-sky-400/50 hover:bg-[#13203A]",
  whatsapp:
    "bg-whatsapp text-whatsapp-foreground border border-emerald-300/40 shadow-[0_0_24px_-6px_rgba(34,197,94,0.55)] hover:brightness-110",
  ghost:
    "text-slate-300 border border-sky-400/15 bg-transparent hover:bg-sky-400/10 hover:text-foreground hover:border-sky-400/35",
};

const sizes = {
  sm: "px-3.5 py-2 text-xs sm:text-sm",
  md: "px-5 py-2.5 text-sm sm:text-base",
  lg: "px-6 py-3.5 text-sm sm:text-base",
};

export function WhatsAppButton({
  href,
  keyword = "IPTV Samsung",
  label,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: Props) {
  const attendant = useAttendant();
  const resolvedHref = rewriteAttendantUrl(href ?? whatsappUrl(keyword), attendant, undefined, keyword);
  return (
    <a
      href={resolvedHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? `${label} via WhatsApp`}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      <WhatsAppIcon className="size-4.5 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
