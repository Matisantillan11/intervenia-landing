import { useRef } from "react";
import DemoForm from "./_components/demo-form";
import Faq from "./_components/faq";
import Features from "./_components/features";
import Hero from "./_components/hero";
import Pillars from "./_components/pillars";
import Problem from "./_components/problem";
import Proof from "./_components/proof";
import Security from "./_components/security";
import SiteFooter from "./_components/site-footer";
import SiteHeader from "./_components/site-header";
import Steps from "./_components/steps";
import { useScrollReveal } from "./_hooks/use-scroll-reveal";

export default function LandingPage() {
  const root = useRef<HTMLDivElement>(null);
  useScrollReveal(root);
  return (
    <div ref={root}>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Proof />
        <Problem />
        <Features />
        <Pillars />
        <Steps />
        <Security />
        <Faq />
        <DemoForm />
      </main>
      <SiteFooter />
    </div>
  );
}
