import type { Metadata } from "next";
import Link from "next/link";

const description =
  "How Nexfound handles project enquiries from its website, Facebook and Instagram lead forms, and WhatsApp.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy | Nexfound",
    description,
    url: "/privacy",
    type: "website",
  },
  twitter: { title: "Privacy Policy | Nexfound", description },
};

export default function PrivacyPage() {
  return (
    <main className="relative z-10 mx-auto max-w-3xl px-6 py-16 sm:px-8 sm:py-24">
      <Link
        href="/"
        className="text-sm text-[#A1A1A6] underline underline-offset-4 hover:text-white"
      >
        Back to Nexfound
      </Link>

      <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-[#A1A1A6]">
        Last updated <time dateTime="2026-12-06">6 December 2026</time>
      </p>

      <div className="mt-8 space-y-8 leading-relaxed text-[#D1D1D6]">
        <p>
          Nexfound operates nexfound.in in India. This policy covers project
          enquiries you send through our website, our Facebook or Instagram
          lead forms, or WhatsApp.
        </p>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">What we collect</h2>
          <p>
            Depending on how you contact us, we receive the name, email address,
            or phone number you provide, along with details about your project.
            Those details may include your idea, the type of software you want
            to build, your budget, and your answers to scoping questions.
          </p>
          <p>
            The website scope estimator calculates your estimate in your
            browser. If you request a tailored plan or send a project brief,
            Nexfound receives the information included in your submission.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">How we use it</h2>
          <p>
            We use your details to review your enquiry, ask questions about
            your project, and provide a scope, estimate, or quote where
            appropriate. We may follow up about that enquiry by email,
            WhatsApp, or phone using the contact details you provide.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">Who handles it</h2>
          <p>
            Resend delivers website form submissions to Nexfound by email. If
            you submit a Facebook or Instagram lead form, Meta operates the
            form and makes the submitted details available to Nexfound. If you
            message us on WhatsApp, WhatsApp handles the conversation under its
            own privacy policy.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">How long we keep it</h2>
          <p>
            We keep enquiries that do not turn into projects for up to 90 days
            after our last communication, unless we need to retain them for a
            legal obligation or to resolve a dispute.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">Your choices</h2>
          <p>
            Email{" "}
            <a
              href="mailto:hello@nexfound.in"
              className="text-white underline underline-offset-4"
            >
              hello@nexfound.in
            </a>{" "}
            to ask what information we hold about you, request a correction or
            deletion, ask us to stop following up, or raise a privacy concern.
          </p>
        </section>
      </div>
    </main>
  );
}
