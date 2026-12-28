import Link from "next/link";
import { SERVICE_PAGES, servicePath } from "@/lib/service-pages";
import { CONTENT_MAX, PAGE_GUTTER_X } from "@/lib/interior-images";
import { STUDIO_LOCATIONS, type StudioLocationId } from "@/lib/locations";

export function ServiceDirectory({ city }: { city: StudioLocationId }) {
  const label = STUDIO_LOCATIONS[city].label;
  return <section aria-labelledby="service-directory-heading" className={`border-t border-ink/10 bg-panel/30 py-14 ${PAGE_GUTTER_X}`}>
    <div className={`mx-auto ${CONTENT_MAX}`}>
      <h2 id="service-directory-heading" className="font-display text-3xl tracking-tight text-ink sm:text-4xl">Explore interior design services in {label}</h2>
      <p className="mt-3 max-w-2xl text-muted">Find the right place to start your design brief.</p>
      <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICE_PAGES.map((service) => <li key={service.slug}>
          <Link href={servicePath(city, service.slug)} className="block h-full rounded-2xl border border-ink/10 bg-canvas p-6 transition hover:border-accent/45 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-accent">
            <h3 className="font-display text-xl text-ink">{service.label}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{service.summary}</p>
            <span className="mt-4 inline-block text-xs font-bold uppercase tracking-wider text-accent-strong">Explore {service.label.toLowerCase()} →</span>
          </Link>
        </li>)}
      </ul>
    </div>
  </section>;
}
