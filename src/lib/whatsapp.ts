/**
 * Monta o link de WhatsApp com sufixo dinâmico contextual para IPTV Samsung.
 * Preserva sempre o número oficial 5562982658713.
 */
export const WHATSAPP_PHONE = "5562982658713";
export const WHATSAPP_DISPLAY = "+55 62 98265-8713";

export const CHECKOUT_URL =
  "https://cliente.connectword.online/assinar?codigo=PROMO35-M4Z8Q3&ref=gabriel&site=iptvsamsung";

export function whatsappUrl(keyword: string = "IPTV Samsung"): string {
  const message = `Olá! Gostaria de falar sobre ${keyword}`;
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`;
}
