import { HeroSection } from "@/components/portal/HeroSection";
import { AboutSection } from "@/components/portal/AboutSection";
import { CoreTeamSection } from "@/components/portal/CoreTeamSection";
import { HackathonSection } from "@/components/portal/HackathonSection";
import { EligibilitySection } from "@/components/portal/EligibilitySection";
import { VibeCodingSection } from "@/components/portal/VibeCodingSection";
import { BootcampSection } from "@/components/portal/BootcampSection";
import { VolunteerSection } from "@/components/portal/VolunteerSection";
import { HowItWorksSection } from "@/components/portal/HowItWorksSection";
import { FAQSection } from "@/components/portal/FAQSection";
import { SponsorsSection } from "@/components/portal/SponsorsSection";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#ffffff] text-[#0a0a0b] antialiased">
      <HeroSection />
              <AboutSection />
        <CoreTeamSection />
        <HackathonSection />
      <EligibilitySection />
      <VibeCodingSection />
      <BootcampSection />
              <VolunteerSection />
        <SponsorsSection />
        <HowItWorksSection />
      <FAQSection />
    </div>
  );
}
