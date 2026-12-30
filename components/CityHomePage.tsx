import { CityPageShell } from "@/components/CityPageShell";
import { DesignIdeasStrip } from "@/components/DesignIdeasStrip";
import { CityAwardsStrip } from "@/components/CityAwardsStrip";
import { FounderSpotlight } from "@/components/FounderSpotlight";
import { Hero } from "@/components/Hero";
import { HomePracticesStrip } from "@/components/HomePracticesStrip";
import { HomeSheebaVillaStrip } from "@/components/HomeSheebaVillaStrip";
import { HomeFaqStrip } from "@/components/HomeFaqStrip";
import { StickyBookBar } from "@/components/StickyBookBar";
import { StudioTrustStrip } from "@/components/StudioTrustStrip";
import { HomeCustomerStoriesStrip } from "@/components/HomeCustomerStoriesStrip";

/**
 * City landing `/[city]` — hero, founder, work, stories, then visit.
 */
export function CityHomePage() {
  return (
    <CityPageShell stickyBar={<StickyBookBar />}>
      <Hero />
      <StudioTrustStrip />
      <FounderSpotlight variant="compact" />
      <CityAwardsStrip />
      <HomePracticesStrip />
      <DesignIdeasStrip />
      <HomeSheebaVillaStrip />
      <HomeCustomerStoriesStrip />
      <HomeFaqStrip />
    </CityPageShell>
  );
}
