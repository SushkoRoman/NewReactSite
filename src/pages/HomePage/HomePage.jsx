import React from "react";
import HeroBanner from "../../components/HeroBanner/HeroBanner";
import FeaturesSection from "../../components/FeaturesSection/FeaturesSection";
import { StoreCatalog } from "../../components/storefront";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <FeaturesSection />
      <StoreCatalog />
    </>
  );
}
