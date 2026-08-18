"use client";

import AboutSection from "@/components/about/about";
import HeroBanner from "@/components/banner/Banner";
import CTASection from "@/components/ctasection/CTASection";
import Partners from "@/components/partners/Partners";
import Quote from "@/components/quote/Quote";
import StatsSection from "@/components/statssection/StatsSection";
import WhySection from "@/components/whysection/whysection";

export default function Page() {
  return (
    <main className="site-main">
      <HeroBanner />
      <WhySection />
      <AboutSection />
      <StatsSection />
      <CTASection />
      <Quote />
      <Partners />
    </main>
  );
}
