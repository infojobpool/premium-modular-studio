import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CityPageShell } from "@/components/CityPageShell";
import { CitySubpageBackLink } from "@/components/CitySubpageBackLink";
import { ServiceDirectory } from "@/components/ServiceDirectory";
import { BreadcrumbJsonLd } from "@/components/SeoJsonLd";
import { STUDIO_LOCATIONS } from "@/lib/locations";
import { Services } from "@/components/Services";
import { isStudioCity } from "@/lib/city-page-copy";
import type { StudioLocationId } from "@/lib/locations";
import { buildMetadataForPath } from "@/lib/seo/page-seo";

type Props = { params: Promise<{ city: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: raw } = await params;
  if (!isStudioCity(raw)) return {};
  return await buildMetadataForPath(`/${raw}/services`);
}

export default async function CityServicesPage({ params }: Props) {
  const { city: raw } = await params;
  if (!isStudioCity(raw)) notFound();
  const city = raw as StudioLocationId;

  return (
    <CityPageShell>
      <BreadcrumbJsonLd crumbs={[{ name: STUDIO_LOCATIONS[city].label, path: `/${city}` }, { name: "Services", path: `/${city}/services` }]} />
      <CitySubpageBackLink city={city} />
      <Services />
      <ServiceDirectory city={city} />
    </CityPageShell>
  );
}
