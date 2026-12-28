import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BlogArticle } from "@/components/BlogArticle";
import { BreadcrumbJsonLd, BlogPostingJsonLd } from "@/components/SeoJsonLd";
import { CityPageShell } from "@/components/CityPageShell";
import { isStudioCity } from "@/lib/city-page-copy";
import { getCityBlogPosts, getBlogPost } from "@/lib/blog-posts";
import { STUDIO_LOCATIONS, type StudioLocationId } from "@/lib/locations";
import { buildMetadataForPath } from "@/lib/seo/page-seo";

type Props = { params: Promise<{ city: string; slug: string }> };

const STUDIO_CITIES: StudioLocationId[] = ["hyderabad", "bhubaneswar"];

export function generateStaticParams() {
  return STUDIO_CITIES.flatMap((city) =>
    getCityBlogPosts(city).map((post) => ({ city, slug: post.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: raw, slug } = await params;
  if (!isStudioCity(raw)) return {};
  const post = getBlogPost(slug, raw);
  if (!post) return {};
  return buildMetadataForPath(`/${raw}/blog/${slug}`);
}

export default async function CityBlogArticlePage({ params }: Props) {
  const { city: raw, slug } = await params;
  if (!isStudioCity(raw)) notFound();
  const post = getBlogPost(slug, raw);
  if (!post) notFound();

  const city = raw as StudioLocationId;
  const cityLabel = STUDIO_LOCATIONS[city].label;

  return (
    <CityPageShell>
      <BreadcrumbJsonLd crumbs={[{ name: cityLabel, path: `/${city}` }, { name: "Blog", path: `/${city}/blog` }, { name: post.title, path: `/${city}/blog/${slug}` }]} />
      <BlogPostingJsonLd post={post} path={`/${city}/blog/${slug}`} />
      <BlogArticle city={city} cityLabel={cityLabel} post={post} />
    </CityPageShell>
  );
}
