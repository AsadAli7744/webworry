import type { Cover } from "../components/BlogCover";
import type { Faq } from "./faqs";

/** One article. Content lives in blogPosts*.ts; pages are built from it. */
export type BlogPost = {
  slug: string;
  /** Cover artwork, drawn in SVG by BlogCover. */
  cover: Cover;
  /** Page heading (h1). */
  title: string;
  /** Title shown in search results, kept short. */
  seoTitle: string;
  description: string;
  /** The phrase this article is written to rank for. */
  keyword: string;
  keywords: string[];
  group: "service" | "audience";
  /** Service page this article supports. */
  service?: string;
  /** Closing sentence with links, written as [text](/path). */
  next?: string;
  published: string;
  updated: string;
  intro: string;
  sections: { title: string; paragraphs: string[]; list?: string[] }[];
  faqs: Faq[];
  /** Slugs of other articles to link to. */
  related: string[];
};
