"use client";

import CTA from "./cta";
import Footer from "./footer";

type FooterLink = {
  label: string;
  href: string;
};

type FooterLinkGroup = {
  category: string;
  links: FooterLink[];
};

type FooterData = {
  description?: string;
  footerLinks?: FooterLinkGroup[];
};

type ContactFooterProps = {
  contactEmail?: string;
  contactPhone?: string;
  footer?: FooterData;
};

export default function ContactFooter({
  contactEmail,
  contactPhone,
  footer,
}: ContactFooterProps) {
  return (
    <>
      <CTA contactEmail={contactEmail} contactPhone={contactPhone} />
      <Footer footer={footer} />
    </>
  );
}
