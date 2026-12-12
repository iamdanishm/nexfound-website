import type { Metadata } from "next";

export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexfound.in",
).origin;

export const organizationId = `${siteUrl}/#organization`;

export function serviceId(slug: string) {
  return `${siteUrl}/${slug}#service`;
}

export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const social = {
    title: `${title} | Nexfound`,
    description,
    images: [
      { url: "/og-image.jpg", width: 1200, height: 630, alt: "Nexfound" },
    ],
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...social,
      url: path,
      type: "website",
      locale: "en_IN",
      siteName: "Nexfound",
    },
    twitter: { ...social, card: "summary_large_image" },
  };
}
