import { contact, site } from "@/content/site";

// Opens a WhatsApp chat with a friendly first line already typed.
// With no number set yet, WhatsApp opens and asks who to send it to.
export function whatsappUrl(text: string = contact.channels.whatsapp.prefill) {
  const number = site.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export const whatsappReady = site.whatsapp.replace(/\D/g, "").length > 6;
