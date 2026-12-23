import type { Metadata } from "next";
import Link from "next/link";
import { BlogCards } from "@/components/BlogCards";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { QuoteLink, WhatsAppLink } from "@/components/links";
import { PageHero } from "@/components/PageHero";
import { Picture } from "@/components/Picture";
import { imageAlt, postBySlug, posts, readMinutes, sectionId } from "@/data/blog";
import { pageMetadata } from "@/data/metadata";
import { serviceBySlug } from "@/data/services";
import { site } from "@/data/site";
import { blogPostData, faqData } from "@/data/structured";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = postBySlug((await params).slug);
  const base = pageMetadata(`/blog/${post.slug}`, post.seoTitle, post.description);
  return {
    ...base,
    keywords: post.keywords,
    authors: [{ name: site.name }],
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: post.published,
      modifiedTime: post.updated,
      authors: [site.name],
    },
  };
}

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });

export default async function BlogPostPage({ params }: Props) {
  const post = postBySlug((await params).slug);
  const service = post.service ? serviceBySlug(post.service) : undefined;
  const related = post.related.map(postBySlug);
  const path = `/blog/${post.slug}`;

  return (
    <>
      <JsonLd data={blogPostData(post)} />
      <JsonLd data={faqData(post.faqs)} />
      <PageHero
        crumbs={[
          { href: "/blog", label: "Blog" },
          { href: path, label: post.title },
        ]}
        title={post.title}
        intro={post.description}
        photo={
          <Picture
            name={post.image}
            alt={imageAlt(post)}
            priority
            sizes="(max-width: 700px) 100vw, 54vw"
          />
        }
      />
      <article className="w guidewrap">
        <div className="text guide">
          <p>
            <small>
              By {site.name}. Updated{" "}
              <time dateTime={post.updated}>{formatDate(post.updated)}</time>.{" "}
              {readMinutes(post)} min read.
            </small>
          </p>
          <p className="blogintro">{post.intro}</p>
          {post.sections.map((section) => (
            <section key={section.title}>
              <h2 id={sectionId(section.title)}>{section.title}</h2>
              {section.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {section.list && (
                <ul>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <p>
            <small>
              Prices on this page are our own package prices. Your quote is
              confirmed in writing before work starts.
            </small>
          </p>
        </div>
        <aside>
          <h2>On this page</h2>
          <ol className="toc">
            {post.sections.map((section) => (
              <li key={section.title}>
                <a href={`#${sectionId(section.title)}`}>{section.title}</a>
              </li>
            ))}
            <li>
              <a href="#faq">Questions and answers</a>
            </li>
          </ol>
          {service && (
            <p>
              Related service:{" "}
              <Link href={`/services/${service.slug}`}>{service.title}</Link>
            </p>
          )}
          <QuoteLink>Get a quote</QuoteLink>
          <WhatsAppLink className="btn line">Ask on WhatsApp</WhatsAppLink>
        </aside>
      </article>
      <FaqSection title="Questions on this topic" items={post.faqs} />
      <section className="blogwrap">
        <div className="w">
          <h2>More guides</h2>
          <BlogCards items={related} />
          <p>
            <Link href="/blog">See all guides</Link> or compare our{" "}
            <Link href="/pricing">website design packages</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
