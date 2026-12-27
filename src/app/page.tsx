import { Hero } from "@/components/home/Hero";
import { Commercial, FeaturedWork, ImpactStrip, Marquee, Reviews, ServiceOverview, TrustAndHire } from "@/components/home/HomeSections";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <ImpactStrip />
      <ServiceOverview />
      <Commercial />
      <FeaturedWork />
      <Reviews />
      <TrustAndHire />
    </>
  );
}
