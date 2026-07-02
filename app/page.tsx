import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import InspiredBy from "@/components/sections/InspiredBy";
import TrustCounters from "@/components/sections/TrustCounters";
import ProblemSolution from "@/components/sections/ProblemSolution";
import WellnessFormula from "@/components/sections/WellnessFormula";
import HowItWorks from "@/components/sections/HowItWorks";
import HowToUse from "@/components/sections/HowToUse";
import ResultsTimeline from "@/components/sections/ResultsTimeline";
import TraditionalDifference from "@/components/sections/TraditionalDifference";
import Sourcing from "@/components/sections/Sourcing";
import PackPricing from "@/components/sections/PackPricing";
import ExpertBanner from "@/components/sections/ExpertBanner";
import OrderForm from "@/components/sections/OrderForm";
import CustomerStories from "@/components/sections/CustomerStories";
import OrderJourney from "@/components/sections/OrderJourney";
import ServicePromise from "@/components/sections/ServicePromise";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";

import StickyWhatsApp from "@/components/persistent/StickyWhatsApp";
import StickyBottomBar from "@/components/persistent/StickyBottomBar";
import ExitIntentPopup from "@/components/persistent/ExitIntentPopup";
import ScrollBackNudge from "@/components/persistent/ScrollBackNudge";

export default function Home() {
  return (
    <>
      <Header />
      <main className="overflow-hidden">
        <Hero />
        <InspiredBy />
        <TrustCounters />
        <ProblemSolution />
        <WellnessFormula />
        <HowItWorks />
        <HowToUse />
        <ResultsTimeline />
        <TraditionalDifference />
        <Sourcing />
        <PackPricing />
        <ExpertBanner />
        <OrderForm />
        <CustomerStories />
        <OrderJourney />
        <ServicePromise />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />

      {/* Persistent Elements */}
      <StickyWhatsApp />
      <StickyBottomBar />
      <ExitIntentPopup />
      <ScrollBackNudge />
    </>
  );
}
