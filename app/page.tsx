export const dynamic = "force-dynamic";

import HeroSection from "@/components/HeroSection";
import Roadmap from "@/components/Roadmap";
import ModulesGrid from "@/components/ModulesGrid";
import FeatureHighlights from "@/components/FeatureHighlights";
import StackSection from "@/components/StackSection";
import SEOSection from "@/components/SEOSection";
import DataModelSection from "@/components/DataModelSection";
import AssetsSection from "@/components/AssetsSection";
import SecuritySection from "@/components/SecuritySection";
import FutureSection from "@/components/FutureSection";
import ShopBySections from "@/components/ShopBySections";
import CollectionSlider from "@/components/CollectionSlider";
import TrustBar from "@/components/TrustBar";
import ArticleSlider from "@/components/ArticleSlider";
import ConsultationCard from "@/components/ConsultationCard";
import ProjectGallery from "@/components/ProjectGallery";
import ImageSearch from "@/components/ImageSearch";

export default function HomePage() {
  return (
    <div className="space-y-16">
      <HeroSection />
      <ShopBySections />
      <CollectionSlider />
      <TrustBar />
      <Roadmap />
      <ModulesGrid />
      <FeatureHighlights />
      <ProjectGallery />
      <ArticleSlider />
      <ImageSearch />
      <ConsultationCard />
      <StackSection />
      <SEOSection />
      <DataModelSection />
      <AssetsSection />
      <SecuritySection />
      <FutureSection />
    </div>
  );
}
