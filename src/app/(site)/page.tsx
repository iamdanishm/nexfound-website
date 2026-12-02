import Header from "../_components/header";
import Hero from "../_components/hero";
import Showcase from "../_components/showcase";
import Process from "../_components/process";
import SprintPricing from "../_components/sprint-pricing";
import Comparison from "../_components/comparison";
import Testimonials from "../_components/testimonials";
import ContactFooter from "../_components/contact-footer";

export const metadata = {
  title: "Turn Your Product Idea Into a Focused MVP | Nexfound",
  description:
    "We architect, design, and ship production-grade Web & Mobile MVPs for ambitious founders in 30 days. Fixed sprints from ₹1,49,000 (Design Sprints from ₹49,000). 100% direct code and IP ownership.",
};

export default function Home() {
  return (
    <>
      <Header />

      <main className="relative z-10 text-[#F0F0F5]">
        {/* 1. Above-The-Fold Studio Hero */}
        <Hero />

        {/* 2. Production Work & Day-30 Handover Anatomy */}
        <Showcase />

        {/* 3. The 30-Day Sprint Roadmap: Week 1 -> Weeks 2–3 -> Week 4 */}
        <Process />

        {/* 4. Transparent Sprint Pricing: Design (₹49k), MVP (₹1.49L), Scale (₹3.49L) */}
        <SprintPricing />

        {/* 5. Why Nexfound: Velocity, Predictability, Autonomy */}
        <Comparison />

        {/* 6. Scope Teardowns & Sprint Guarantees */}
        <Testimonials />
      </main>

      {/* 7. 60-Second Founder Brief Intake & Studio Footer */}
      <ContactFooter />
    </>
  );
}