import Hero from "../../components/sections/Hero/Hero";
import RegionsSection from "../../components/sections/RegionsSection/RegionsSection";
import ThemeCollectionsSection from "../../components/sections/ThemeCollectionsSection/ThemeCollectionsSection";
import IndiaLaunchSection from "../../components/sections/IndiaLaunchSection/IndiaLaunchSection";
import OurApproachSection from "../../components/sections/OurApproachSection/OurApproachSection";
import FieldNotesSection from "../../components/sections/FieldNotesSection/FieldNotesSection";

const Home = () => {
  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#1C1B18]">
      {/* 01: Video-Only Global Hero + Search */}
      <Hero />

      {/* 02: Global Regions & Destination Previews */}
      <RegionsSection />

      {/* 03: Explore by Theme */}
      <ThemeCollectionsSection />

      {/* 04: India as the First Complete Country Journey */}
      <IndiaLaunchSection />

      {/* 05: Concise Our Approach Section */}
      <OurApproachSection />

      {/* 06: The Journal */}
      <FieldNotesSection />
    </main>
  );
};

export default Home;
