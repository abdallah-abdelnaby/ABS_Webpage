import { ContactSection } from "@/components/contact-section";
import { HeroSection } from "@/components/hero-section";
import { ServicesGrid } from "@/components/services-grid";
import { TeamSection } from "@/components/team-section";
import { WorkSection } from "@/components/work-section";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <>
      <HeroSection hero={siteConfig.hero} />
      <WorkSection work={siteConfig.work} />
      <ServicesGrid services={siteConfig.services} />
      <TeamSection team={siteConfig.team} />
      <ContactSection contact={siteConfig.contact} />
    </>
  );
}
