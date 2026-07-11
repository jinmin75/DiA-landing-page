import { Header } from "@/components/layout/Header";
import { StickyCTA } from "@/components/layout/StickyCTA";
import { Footer } from "@/components/layout/Footer";
import { AfterWorkshop } from "@/components/sections/AfterWorkshop";
import { Audience } from "@/components/sections/Audience";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { FounderTeam } from "@/components/sections/FounderTeam";
import { Hero } from "@/components/sections/Hero";
import { OperatingModel } from "@/components/sections/OperatingModel";
import { Philosophy } from "@/components/sections/Philosophy";
import { PortfolioEvidence } from "@/components/sections/PortfolioEvidence";
import { Problem } from "@/components/sections/Problem";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { SessionTracks } from "@/components/sections/SessionTracks";
import { SystemDepth } from "@/components/sections/SystemDepth";
import { MotionProvider } from "@/components/scroll/MotionProvider";
import { ArtifactRailProvider } from "@/components/scroll/ArtifactRailContext";
import { ArtifactRail } from "@/components/scroll/ArtifactRail";

export default function Home() {
  return (
    <MotionProvider>
      <ArtifactRailProvider>
        <Header />
        <main>
          <Hero />
          <ProofStrip />
          <Problem />
          <OperatingModel />
          <SessionTracks />
          <SystemDepth />
          <Services />
          <AfterWorkshop />
          <PortfolioEvidence />
          <Audience />
          <Process />
          <Philosophy />
          <FounderTeam />
          <ContactCTA />
        </main>
        <ArtifactRail />
        <Footer />
        <StickyCTA />
      </ArtifactRailProvider>
    </MotionProvider>
  );
}