// Public contact details only. Enquiry delivery is configured separately.
export const business = {
  name: "Nexfound",
  email: "hello@nexfound.in",
  phone: "+91 9321456661",
  areaServed: "Worldwide",
} as const;

export function whatsappUrl(phone: string = business.phone) {
  return `https://wa.me/${phone.replace(/\D/g, "")}`;
}
