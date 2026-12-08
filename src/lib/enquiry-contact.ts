export function parseContact(value: unknown) {
  if (typeof value !== "string" || value.length > 254) return null;
  const contact = value.trim();
  if (/^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9-]+(?:\.[A-Z0-9-]+)+$/i.test(contact)) {
    return { method: "email" as const, value: contact };
  }

  if (!/^\+?[\d ()-]+$/.test(contact)) return null;
  const digits = contact.replace(/\D/g, "");
  const international = !contact.startsWith("+") && digits.length === 10 ? "91" + digits : digits;
  if (!/^[1-9]\d{9,14}$/.test(international)) return null;
  return { method: "whatsapp" as const, value: "+" + international };
}
