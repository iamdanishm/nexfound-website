import Header from "../_components/header";
import Hero from "../_components/hero";
import ScopeEstimator from "../_components/scope-estimator";
import Process from "../_components/process";
import SprintPricing from "../_components/sprint-pricing";
import Comparison from "../_components/comparison";
import Testimonials from "../_components/testimonials";
import ContactFooter from "../_components/contact-footer";

import { EstimateProvider } from "../_components/estimate-context";

import { pageMetadata, siteUrl } from "../seo";

const description =
  "Nexfound builds custom software, web and mobile apps, and internal tools for startups and businesses worldwide from Thane, Maharashtra, India.";

export const metadata = pageMetadata(
  "/",
  "Custom Software & App Development Company in India",
  description,
);

const organizationId = `${siteUrl}/#organization`;
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Nexfound",
      inLanguage: "en",
      publisher: { "@id": organizationId },
    },
    {
      "@type": "Organization",
      "@id": organizationId,
      name: "Nexfound",
      url: siteUrl,
      logo: `${siteUrl}/apple-touch-icon.png`,
      email: "hello@nexfound.in",
      description,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Thane",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      areaServed: "Worldwide",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Software development services",
        itemListElement: [
          "Custom software development",
          "Web application development",
          "Mobile app development",
          "Internal business tools",
        ].map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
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
