import Header from "../_components/header";
import Hero from "../_components/hero";
import ScopeEstimator from "../_components/scope-estimator";
import Process from "../_components/process";
import SprintPricing from "../_components/sprint-pricing";
import Comparison from "../_components/comparison";
import Testimonials from "../_components/testimonials";
import ContactFooter from "../_components/contact-footer";

import { EstimateProvider } from "../_components/estimate-context";

export const metadata = {
  title: "Custom Apps & Software for Non-Technical Founders",
  description:
    "Turn your idea into a real app and own everything from Day 1. Get a quote based on your project requirements and pay in milestones.",
};

export default function Home() {
  return (
    <EstimateProvider>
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
