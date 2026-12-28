import { getSiteUrl } from "@/lib/site-url";
import type { BlogPost } from "@/lib/blog-posts";

type Crumb = { name: string; path: string };
function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
export function BreadcrumbJsonLd({ crumbs }: { crumbs: readonly Crumb[] }) {
  const origin = getSiteUrl();
  return <JsonLd data={{
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((crumb, index) => ({
      "@type": "ListItem", position: index + 1, name: crumb.name, item: new URL(crumb.path, origin).href,
    })),
  }} />;
}
export function BlogPostingJsonLd({ post, path }: { post: BlogPost; path: string }) {
  const origin = getSiteUrl();
  return <JsonLd data={{
    "@context": "https://schema.org", "@type": "BlogPosting",
    headline: post.title, description: post.summary, datePublished: post.publishedAt,
    image: [new URL(post.image, origin).href], mainEntityOfPage: new URL(path, origin).href,
    author: { "@type": "Organization", name: "Vivid In2erio", url: origin },
    publisher: { "@type": "Organization", name: "Vivid In2erio", url: origin },
  }} />;
}
