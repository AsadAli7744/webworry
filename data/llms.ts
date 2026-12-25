import { posts } from "./blog";
import { homeFaqs, pricingFaqs } from "./faqs";
import { costGuide } from "./guides";
import { packages, packageTerms } from "./packages";
import { allServices } from "./services";
import { absoluteUrl, site } from "./site";

const summary = `${site.description} Based online and working across the US and worldwide, by email and WhatsApp.`;

const pages = [
  ["Home", "/", "What WebWorry does and who it is for."],
  ["Services", "/services", "Every kind of website we build, repair and improve."],
  ["Pricing", "/pricing", "Three fixed packages with what each includes."],
  ["Compare", "/compare", "WebWorry compared with Wix, Squarespace and WordPress."],
  ["Blog", "/blog", "Guides on website design, prices, SEO, stores and bookings."],
  ["Work", "/work", "Concept websites for different kinds of business."],
  ["About", "/about", "Who is behind WebWorry and how we work."],
  ["Contact", "/contact", "Ask for a quote."],
] as const;

const header = () => [
  `# ${site.name}`,
  "",
  `> ${summary}`,
  "",
];

/** Short index for AI assistants, following the llms.txt convention. */
export function llmsTxt() {
  return [
    ...header(),
    "## Main pages",
    ...pages.map(([name, path, text]) => `- [${name}](${absoluteUrl(path)}): ${text}`),
    "",
    "## Packages",
    ...packages.map(
      (item) =>
        `- ${item.name}, ${item.price}: ${item.pages}, ready in ${item.delivery}. ${item.summary} (${absoluteUrl("/pricing")})`,
    ),
    "",
    "## Services",
    ...allServices.map(
      (item) =>
        `- [${item.title}](${absoluteUrl(`/services/${item.slug}`)}): ${item.seo.description}`,
    ),
    "",
    "## Guides",
    `- [${costGuide.title}](${absoluteUrl(`/guides/${costGuide.slug}`)}): ${costGuide.description}`,
    ...posts.map(
      (post) =>
        `- [${post.title}](${absoluteUrl(`/blog/${post.slug}`)}): ${post.description}`,
    ),
    "",
    "## Contact",
    `- Email: ${site.email}`,
    `- WhatsApp: ${site.whatsapp.display}`,
    `- Website: ${absoluteUrl("/")}`,
    "",
    "## Optional",
    `- [Full version of this file](${absoluteUrl("/llms-full.txt")}): packages, services and answers to common questions in one place.`,
    "",
  ].join("\n");
}

/** Longer version with the facts an assistant needs to answer questions about us. */
export function llmsFullTxt() {
  const faq = (items: { question: string; answer: string }[]) =>
    items.flatMap((item) => [`### ${item.question}`, item.answer, ""]);
  return [
    ...header(),
    "## About",
    `${site.name} designs and builds websites for small businesses and startups. Prices are agreed before work starts. Domain and hosting are separate costs paid directly by the client.`,
    "",
    "## Packages and prices (USD)",
    ...packages.flatMap((item) => [
      `### ${item.name}: ${item.price}`,
      `${item.pages}, ready in ${item.delivery}. ${item.summary}`,
      ...item.includes.map((line) => `- ${line}`),
      "",
    ]),
    packageTerms,
    "",
    `More detail: ${absoluteUrl("/pricing")}`,
    "",
    "## Services",
    ...allServices.flatMap((item) => [
      `### ${item.title}`,
      item.seo.description,
      `Page: ${absoluteUrl(`/services/${item.slug}`)}`,
      "",
    ]),
    "## Frequently asked questions",
    ...faq(homeFaqs),
    ...faq(pricingFaqs.filter((item) => !homeFaqs.includes(item))),
    "## Guide",
    `- [${costGuide.title}](${absoluteUrl(`/guides/${costGuide.slug}`)}): ${costGuide.description}`,
    "",
    "## Contact",
    `- Email: ${site.email}`,
    `- WhatsApp: ${site.whatsapp.display}`,
    `- Website: ${absoluteUrl("/")}`,
    "",
  ].join("\n");
}
