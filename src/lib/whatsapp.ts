export const WHATSAPP_DISPLAY_NUMBER = '+55 47 9155-7148';

const WHATSAPP_NUMBER = WHATSAPP_DISPLAY_NUMBER.replace(/\D/g, '');
const DEFAULT_MESSAGE =
  'Olá, Leandro! Cheguei pelo AUREN e gostaria de conversar sobre um projeto.';

export function getWhatsAppUrl(message = DEFAULT_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
