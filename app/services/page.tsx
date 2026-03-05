import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ServicesHero } from "@/components/services-hero";
import { ServicesAbout } from "@/components/services-about";
import { ImplementationServices } from "@/components/implementation-services";
import { EngagementModels } from "@/components/engagement-models";
import { IndustryExpertise } from "@/components/industry-expertise";
import { ServicesContact } from "@/components/services-contact";

export const metadata: Metadata = {
  title: "Our Services | Hogwarts SAP Consultancy",
  description:
    "Comprehensive SAP services including implementation, optimization, custom development, and ongoing support. Discover how we can transform your enterprise.",
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <ServicesHero />
        <ServicesAbout />
        <ImplementationServices />
        <EngagementModels />
        <IndustryExpertise />
        <ServicesContact />
      </main>
      <Footer />
    </>
  );
}
