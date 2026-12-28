import { AnubiClientsWall } from "@/components/about/AnubiClientsWall";
import { AnubiCtaSection } from "@/components/about/AnubiCtaSection";
import { AnubiDarkCode } from "@/components/about/AnubiDarkCode";
import { AnubiDarkLab } from "@/components/about/AnubiDarkLab";
import { AnubiExploreStrip } from "@/components/about/AnubiExploreStrip";
import { AnubiFeaturedReel } from "@/components/about/AnubiFeaturedReel";
import { AnubiOrbitHero } from "@/components/about/AnubiOrbitHero";
import { AnubiServicesConstellation } from "@/components/about/AnubiServicesConstellation";
import { usePageTitle } from "@/lib/metadata";

export function AboutPage() {
  usePageTitle(
    "About NetGuru",
    "Discover how NetGuru Digital Service Centre combines specification-first document verification, verified official portals, and guided assistance."
  );

  return (
    <>
      <AnubiOrbitHero />
      <AnubiClientsWall />
      <AnubiServicesConstellation />
      <AnubiFeaturedReel />
      <AnubiExploreStrip />
      <AnubiDarkLab />
      <AnubiDarkCode />
      <AnubiCtaSection />
    </>
  );
}
