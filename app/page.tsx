import { CollaborationSection } from "@/components/CollaborationSection";
import { CTASection } from "@/components/CTASection";
import { FeatureCluster } from "@/components/FeatureCluster";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HookArchetypes } from "@/components/HookArchetypes";
import { Navbar } from "@/components/Navbar";
import { PipelineSection } from "@/components/PipelineSection";
import { UseCases } from "@/components/UseCases";

export default function Page() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <FeatureCluster />
        <UseCases />
        <PipelineSection />
        <HookArchetypes />
        <CollaborationSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
