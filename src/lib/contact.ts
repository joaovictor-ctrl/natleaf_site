export const WHATSAPP_NUMBER = "5521975190000";

export const DEFAULT_WHATSAPP_MESSAGE =
  "Olá, quero entender o suporte da Natleaf para importação de Cannabis medicinal.";

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_URL = whatsappUrl();

export const CONTACT_PHONE_DISPLAY = "+55 21 97519-0000";
export const CONTACT_PHONE_HREF = "tel:+5521975190000";

export const MEDICAL_GUIDE_URL = "https://guia.natleaf.com.br";
