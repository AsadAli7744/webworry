import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { site } from "./site";

/** The picture shown when a page is shared: its own in public/og, or the general one. */
export const shareImage = (name?: string) =>
  name && existsSync(join(process.cwd(), "public", "og", `${name}.jpg`))
    ? `/og/${name}.jpg`
    : "/og.jpg";

/** Title, description, canonical address and share preview for one page. */
export function pageMetadata(
  path: string,
  title: string,
  description: string,
  /** Name of a picture in public/og, without ".jpg". */
  image?: string,
): Metadata {
  const picture = shareImage(image);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title,
      description,
      images: [
        {
          url: picture,
          width: 1200,
          height: 630,
          alt: picture === "/og.jpg" ? "WebWorry, websites from $100" : title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [picture],
    },
  };
}
