import type { BlogPost } from "./blogTypes";
import { audiencePosts } from "./blogPostsAudiences";
import { moreAudiencePosts, moreServicePosts } from "./blogPostsMore";
import { servicePosts } from "./blogPostsServices";
import type { Faq } from "./faqs";

export type { BlogPost } from "./blogTypes";

/** Every article, newest first, services before business types. */
export const posts: BlogPost[] = [
  ...servicePosts,
  ...moreServicePosts,
  ...audiencePosts,
  ...moreAudiencePosts,
];

export const postBySlug = (slug: string) => {
  const post = posts.find((item) => item.slug === slug);
  if (!post) throw new Error(`Unknown blog post: ${slug}`);
  return post;
};

export const postsIn = (group: BlogPost["group"]) =>
  posts.filter((post) => post.group === group);

/** Up to three articles that support a service page. */
export const postsForService = (slug: string) =>
  posts
    .filter(
      (post) =>
        post.service === slug || post.next?.includes(`(/services/${slug})`),
    )
    .slice(0, 3);

/** Roughly how long an article takes to read, at 220 words a minute. */
export const readMinutes = (post: BlogPost) => {
  const words = [
    post.intro,
    ...post.sections.flatMap((section) => [
      section.title,
      ...section.paragraphs,
      ...(section.list ?? []),
    ]),
  ]
    .join(" ")
    .split(/\s+/).length;
  return Math.max(2, Math.round(words / 220));
};

/** Anchor for a section heading, used by the contents list. */
export const sectionId = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Questions shown on the blog home page. */
export const blogFaqs: Faq[] = [
  {
    question: "How much does a small business website cost?",
    answer:
      "Our packages are $100 for 3 to 5 pages, $249 for 10 to 12 pages and $499 for up to 25 pages, with the price agreed before work starts. Domain and hosting are separate costs paid directly by you.",
  },
  {
    question: "Does my small business really need a website?",
    answer:
      "Most customers look a business up before they call or visit. A website lets them check what you do, where you are and how to reach you at any hour.",
  },
  {
    question: "How can a new website get found on Google?",
    answer:
      "Give each page a clear title and description, make the site fast on phones, keep your business details consistent and submit your sitemap to Google Search Console. Nobody can promise a ranking, but good setup gives you a fair chance.",
  },
  {
    question: "What is the difference between a domain and hosting?",
    answer:
      "The domain is your web address, such as yourbusiness.com. Hosting is the service that keeps your website online. They are bought separately and usually renewed yearly.",
  },
  {
    question: "Which pages should a small business website have?",
    answer:
      "Start with a home page, your services, an about page and a contact page. Add pages for prices, a gallery or frequently asked questions when customers need them.",
  },
  {
    question: "Do you build websites for businesses outside the US?",
    answer:
      "Yes. Most of our work is for businesses in the US, but we take clients anywhere. We work online and over WhatsApp.",
  },
];
