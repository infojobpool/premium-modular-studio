import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { CityPageShell } from "@/components/CityPageShell";
import { CitySubpageBackLink } from "@/components/CitySubpageBackLink";
import { BreadcrumbJsonLd } from "@/components/SeoJsonLd";
import { ServiceDirectory } from "@/components/ServiceDirectory";
import { SERVICE_PAGES, getServicePage, servicePath } from "@/lib/service-pages";
import { isStudioCity } from "@/lib/city-page-copy";
import { STUDIO_LOCATIONS } from "@/lib/locations";
import { CONTENT_MAX, PAGE_GUTTER_X } from "@/lib/interior-images";
import { buildMetadataForPath } from "@/lib/seo/page-seo";

type Props = { params: Promise<{ city: string; slug: string }> };
export function generateStaticParams() {
  return (["hyderabad", "bhubaneswar"] as const).flatMap(city => SERVICE_PAGES.map(service => ({ city, slug: service.slug })));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city, slug } = await params;
  if (!isStudioCity(city) || !getServicePage(slug)) return {};
  return buildMetadataForPath(servicePath(city, slug));
}
export default async function ServiceDetail({ params }: Props) {
  const { city, slug } = await params;
  if (!isStudioCity(city)) notFound();
  const service = getServicePage(slug);
  if (!service) notFound();
  const location = STUDIO_LOCATIONS[city];
  const content = service.cities[city];
  const path = servicePath(city, slug);
  return <CityPageShell>
    <BreadcrumbJsonLd crumbs={[{ name: location.label, path: `/${city}` }, { name: "Services", path: `/${city}/services` }, { name: service.title, path }]} />
    <CitySubpageBackLink city={city} />
    <main className={`py-14 sm:py-20 ${PAGE_GUTTER_X}`}>
      <div className={`mx-auto ${CONTENT_MAX}`}>
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted"><Link className="hover:underline" href={`/${city}/services`}>Services</Link> / {service.label}</nav>
        <div className={service.image ? "grid gap-10 lg:grid-cols-2 lg:items-center" : "max-w-4xl"}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-strong">{location.label} · Vivid In2erio</p>
            <h1 className="mt-4 font-display text-4xl tracking-tight text-ink sm:text-5xl">{service.title} in {location.label}</h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">{content.introduction}</p>
            <Link href={`/${city}/contact`} className="mt-7 inline-flex rounded-full bg-ink px-7 py-3 text-sm font-semibold text-canvas transition hover:bg-accent-strong">Book a free consultation →</Link>
          </div>
          {service.image ? <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-ink/10 bg-panel shadow-sm">
            <Image src={service.image} alt={service.alt ?? service.label} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div> : null}
        </div>
        <section className="mt-14 rounded-3xl border border-ink/10 bg-panel/40 p-7 sm:p-10">
          <h2 className="font-display text-2xl text-ink">Planning for your {location.label} project</h2>
          <p className="mt-4 max-w-4xl text-base leading-relaxed text-muted">{content.planning}</p>
        </section>
        <section className="mt-14">
          <h2 className="font-display text-3xl text-ink">What to discuss with your designer</h2>
          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {service.considerations.map(item => <article key={item.heading} className="rounded-2xl border border-ink/10 bg-canvas p-6"><h3 className="font-display text-xl text-ink">{item.heading}</h3><p className="mt-3 leading-relaxed text-muted">{item.body}</p></article>)}
          </div>
        </section>
        <section className="mt-14 rounded-3xl border border-ink/10 p-7 sm:p-10">
          <h2 className="font-display text-2xl text-ink">See design inspiration and discuss your brief</h2>
          <p className="mt-3 max-w-3xl text-muted">Share your floor plan, inspiration, approximate budget and preferred timeline with the {location.label} team. The studio can help identify the next planning step based on your project.</p>
          <div className="mt-5 flex flex-wrap gap-4">
            <Link href={content.projectPath} className="font-semibold text-accent-strong hover:underline">{content.projectLabel} →</Link>
            <Link href={`/${city}/contact`} className="font-semibold text-accent-strong hover:underline">Visit the {location.label} studio →</Link>
          </div>
        </section>
      </div>
    </main>
    <ServiceDirectory city={city} />
  </CityPageShell>;
}
