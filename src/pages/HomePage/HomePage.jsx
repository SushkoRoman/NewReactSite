import React from "react";
import HeroBanner from "../../components/HeroBanner/HeroBanner";
import FeaturesSection from "../../components/FeaturesSection/FeaturesSection";
import CatalogSection from "../../components/CatalogSection/CatalogSection";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <FeaturesSection />
      <CatalogSection />
    </>
  );
}
