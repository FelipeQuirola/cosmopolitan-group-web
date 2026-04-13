export function normalizePhoneE164(phone: string) {
  return phone.replace(/[^\d]/g, "");
}

export function buildWhatsAppLink(phoneE164: string, text: string) {
  const clean = normalizePhoneE164(phoneE164);
  const encoded = encodeURIComponent(text);
  return `https://wa.me/${clean}?text=${encoded}`;
}
