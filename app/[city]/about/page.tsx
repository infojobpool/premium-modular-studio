import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CityPageShell } from "@/components/CityPageShell";
import { CitySubpageBackLink } from "@/components/CitySubpageBackLink";
import { About } from "@/components/About";
import { CityAwardsStrip } from "@/components/CityAwardsStrip";
import { FounderSpotlight } from "@/components/FounderSpotlight";
import { StudioTeamSection } from "@/components/StudioTeamSection";
import { isStudioCity } from "@/lib/city-page-copy";
import type { StudioLocationId } from "@/lib/locations";
import { buildMetadataForPath } from "@/lib/seo/page-seo";

type Props = { params: Promise<{ city: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: raw } = await params;
  if (!isStudioCity(raw)) return {};
  return await buildMetadataForPath(`/${raw}/about`);
}

export default async function CityAboutPage({ params }: Props) {
  const { city: raw } = await params;
  if (!isStudioCity(raw)) notFound();
  const city = raw as StudioLocationId;

  return (
    <CityPageShell>
      <CitySubpageBackLink city={city} />
      <About />
      <FounderSpotlight />
      <CityAwardsStrip />
      <StudioTeamSection />
    </CityPageShell>
  );
}
