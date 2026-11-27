import Hero from "@/components/home/Hero";
import VideoManifesto from "@/components/home/VideoManifesto";
import CategoriesRail from "@/components/home/CategoriesRail";
import Showroom from "@/components/home/Showroom";
import ForHimForHer from "@/components/home/ForHimForHer";
import Stats from "@/components/home/Stats";
import ServicesTeaser from "@/components/home/ServicesTeaser";
import GearTeaser from "@/components/home/GearTeaser";
import EmblemSection from "@/components/home/EmblemSection";
import StoresTeaser from "@/components/home/StoresTeaser";
import Testimonials from "@/components/home/Testimonials";
import FinalCTA from "@/components/home/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <VideoManifesto />
      <CategoriesRail />
      <Showroom />
      <ForHimForHer />
      <Stats />
      <ServicesTeaser />
      <GearTeaser />
      <EmblemSection />
      <StoresTeaser />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
