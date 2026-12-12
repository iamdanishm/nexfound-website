import type { Metadata } from "next";
import Link from "next/link";

const description =
  "Nexfound’s terms for project estimates, milestone payments, refunds, code ownership, and post-handover support.";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description,
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms & Conditions | Nexfound",
    description,
    url: "/terms",
    type: "website",
  },
  twitter: { title: "Terms & Conditions | Nexfound", description },
};

export default function TermsPage() {
  return (
    <main className="relative z-10 mx-auto max-w-3xl px-6 py-16 sm:px-8 sm:py-24">
      <Link
        href="/"
        className="text-sm text-[#A1A1A6] underline underline-offset-4 hover:text-white"
      >
        Back to Nexfound
      </Link>

      <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        Terms &amp; Conditions
      </h1>
      <p className="mt-3 text-sm text-[#A1A1A6]">
        Last updated <time dateTime="2026-12-12">12 December 2026</time>
      </p>

      <div className="mt-8 space-y-8 leading-relaxed text-[#D1D1D6]">
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">Estimates and planning</h2>
          <p>
            The scope planner suggests features for a first release. Nexfound
            prepares a quote and timeline after reviewing your requirements. Initial planning can take place before
            payment. Before coding begins, Nexfound and the client agree in
            writing on the features, user flows, deliverables, price, and
            milestone schedule.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">Payments and project start</h2>
          <p>
            The standard schedule is 40% at kickoff, 30% at the working preview,
            and 30% at final handover. The project officially starts when
            Nexfound receives the kickoff payment after the scope is approved.
            Domain, hosting, and other third-party costs are paid directly
            through the client’s accounts where applicable.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">Cancellation and kickoff refunds</h2>
          <p>
            The client can cancel by emailing{" "}
            <a href="mailto:hello@nexfound.in" className="text-white underline underline-offset-4">
              hello@nexfound.in
            </a>.
            If Nexfound receives the request within 48 hours of receiving the
            kickoff payment, Nexfound refunds that payment in full, even if
            coding has started. After 48 hours, the client can still cancel,
            and Nexfound keeps the kickoff payment even if coding has yet to
            begin. The project agreement covers payments and work in progress
            at any later milestone. Rights under applicable law still apply.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">Changes to the agreed scope</h2>
          <p>
            During the first 48 hours after kickoff, the client can request
            minor adjustments to agreed features and user flows at no extra
            charge. After that window, Nexfound can still include small
            adjustments at no extra charge when they have minimal impact on
            the code or development schedule. New features, major changes, and
            requests outside the agreed scope are quoted separately. Nexfound
            confirms any additional cost and timeline impact with the client
            before starting that work.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">Code ownership and access</h2>
          <p>
            The client owns the custom code Nexfound creates for their project
            from the start. Within seven days of kickoff, Nexfound helps set up
            the project repository in a GitHub account or organization the
            client controls, shares the code written to date, and continues
            development there. Third-party software remains subject to its own
            licence terms.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">Weekly updates</h2>
          <p>
            While the project is active, Nexfound and the client agree on a day
            for a weekly project update meeting of at least 10 minutes.
            Nexfound uses the meeting to show progress, discuss decisions or
            blockers, and agree on the next steps.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">Handover and support</h2>
          <p>
            Nexfound provides seven days of support at no extra charge after
            handover. This includes help using the delivered software and fixes
            for issues within the agreed scope. Nexfound quotes new features and
            scope changes separately. Support or fixes requested after the
            seven-day period are priced based on the work required.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">Contact</h2>
          <p>
            For questions about these terms or a project, email{" "}
            <a href="mailto:hello@nexfound.in" className="text-white underline underline-offset-4">
              hello@nexfound.in
            </a>.
            For information about how Nexfound handles enquiries, see the{" "}
            <Link href="/privacy" className="text-white underline underline-offset-4">
              Privacy Policy
            </Link>.
          </p>
        </section>
      </div>
    </main>
  );
}
