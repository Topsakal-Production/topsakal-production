export interface SeoProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
}

export const SITE = {
  name: "TOPSAKAL PRODUCTION",
  url: "https://topsakalproduction.com",
  defaultDescription:
    "TOPSAKAL PRODUCTION is a creative technology studio building games, worlds, and digital experiences.",
  defaultImage: "/images/og/default.jpg",
  twitterHandle: "@topsakalprod",
};

export function buildSeo({
  title,
  description,
  path = "/",
  image = SITE.defaultImage,
  type = "website",
}: SeoProps) {
  const url = new URL(path, SITE.url).toString();
  const imageUrl = new URL(image, SITE.url).toString();
  const fullTitle = title === SITE.name ? title : `${title} — ${SITE.name}`;

  return {
    title: fullTitle,
    description,
    canonical: url,
    openGraph: {
      title: fullTitle,
      description,
      url,
      image: imageUrl,
      type,
      siteName: SITE.name,
    },
    twitter: {
      card: "summary_large_image",
      site: SITE.twitterHandle,
      title: fullTitle,
      description,
      image: imageUrl,
    },
  };
}
