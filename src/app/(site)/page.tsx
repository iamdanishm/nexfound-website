import Header from "../_components/header";
import Hero from "../_components/hero";
import ScopeEstimator from "../_components/scope-estimator";
import Process from "../_components/process";
import SprintPricing from "../_components/sprint-pricing";
import Comparison from "../_components/comparison";
import Testimonials from "../_components/testimonials";
import ContactFooter from "../_components/contact-footer";

import { EstimateProvider } from "../_components/estimate-context";

import { business } from "../business";
import { services } from "../services";
import { organizationId, pageMetadata, serviceId, siteUrl } from "../seo";

const description =
  "Nexfound builds custom software, web and mobile apps, and internal tools for startups and businesses worldwide from Thane, Maharashtra, India.";

export const metadata = pageMetadata(
  "/",
  "Custom Software & App Development Company in India",
  description,
);

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: business.name,
      inLanguage: "en",
      publisher: { "@id": organizationId },
    },
    {
      "@type": "Organization",
      "@id": organizationId,
      name: business.name,
      url: siteUrl,
      logo: `${siteUrl}/apple-touch-icon.png`,
      email: business.email,
      telephone: business.phone.replace(/\s/g, ""),
      description,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Thane",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      areaServed: business.areaServed,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Software development services",
        itemListElement: services.map(({ slug, label }) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": serviceId(slug),
            name: label,
            url: `${siteUrl}/${slug}`,
            provider: { "@id": organizationId },
          },
        })),
      },
    },
  ],
};

export default function Home() {
  return (
    <EstimateProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />

      <main className="relative z-10 text-[#F5F5F7]">
        <Hero />
        <ScopeEstimator />
        <Process />
        <SprintPricing />
        <Comparison />
        <Testimonials />
      </main>

      <ContactFooter />
    </EstimateProvider>
  );
}
