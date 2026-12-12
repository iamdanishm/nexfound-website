import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../_components/header";
import ContactFooter from "../../_components/contact-footer";
import { EstimateProvider } from "../../_components/estimate-context";
import { business } from "../../business";
import { organizationId, pageMetadata, serviceId, siteUrl } from "../../seo";
import { services } from "../../services";
import { content } from "./content";
import Example from "./example";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ service: slug }));
}

type Props = { params: Promise<{ service: string }> };

async function getService(params: Props["params"]) {
  const { service } = await params;
  const match = services.find(({ slug }) => slug === service);
  if (!match) notFound();
  return { ...match, ...content[match.slug] };
}

export async function generateMetadata({ params }: Props) {
  const { slug, label, description } = await getService(params);
  return pageMetadata(`/${slug}`, label, description);
}

export default async function ServicePage({ params }: Props) {
  const service = await getService(params);
  const { slug, label, description, example, reference, steps } = service;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": serviceId(slug),
    name: label,
    description,
    url: `${siteUrl}/${slug}`,
    provider: { "@type": "Organization", "@id": organizationId, name: business.name },
    areaServed: business.areaServed,
  };

  return (
    <EstimateProvider key={slug}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Header />
      <main className="container-custom relative z-10 text-[#F5F5F7]">
        <div className="grid items-center gap-10 pt-32 pb-16 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:pt-44 lg:pb-24">
          <div>
            <span className="studio-badge">Nexfound services</span>
            <h1 className="mt-6 text-[clamp(2rem,8.6vw,4rem)] font-semibold leading-[1.08] tracking-tight text-balance">{label}</h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">{service.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a href="#contact" className="btn-primary">Discuss your project <span aria-hidden="true">↗</span></a>
              <a href="#examples" className="text-sm font-medium text-zinc-300 hover:text-white">Explore use cases ↓</a>
            </div>
          </div>
          <Example example={example} reference={reference} steps={steps} />
        </div>
        <section id="examples" className="scroll-mt-24 border-y border-white/10 py-16">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{service.heading}</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {service.cases.map(([title, copy], i) => (
              <article key={title}>
                <span className="font-mono text-xs text-zinc-400">0{i + 1} /</span>
                <h3 className="mt-3 text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-zinc-400">{copy}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="grid gap-8 py-16 lg:grid-cols-[2fr_3fr]">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Before we build</h2>
            <p className="my-5 max-w-sm leading-relaxed text-zinc-400">
              We agree on scope, milestones and a project-specific quote before coding starts. You own the code from day one.
            </p>
            <Link href="/#pricing" className="text-sm font-semibold hover:underline">How we quote →</Link>
          </div>
          <div>
            {service.faq.map(([question, answer]) => (
              <details className="group border-b border-white/10" key={question}>
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 font-medium [&::-webkit-details-marker]:hidden">
                  {question}<span aria-hidden="true" className="text-xl group-open:rotate-45">+</span>
                </summary>
                <p className="pb-6 leading-relaxed text-zinc-400">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <ContactFooter />
    </EstimateProvider>
  );
}
