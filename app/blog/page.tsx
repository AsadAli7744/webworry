import type { Metadata } from "next";
import Link from "next/link";
import { BlogCards } from "@/components/BlogCards";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { QuoteLink, WhatsAppLink } from "@/components/links";
import { PageHero } from "@/components/PageHero";
import { Picture } from "@/components/Picture";
import { blogFaqs, postsIn } from "@/data/blog";
import { pageMetadata } from "@/data/metadata";
import { blogIndexData, faqData } from "@/data/structured";

export const metadata: Metadata = pageMetadata(
  "/blog",
  "Website Design Blog: Guides for Small Businesses",
  "Plain guides on small business website design, pricing, SEO, online stores, booking and more, written for owners who want a website that brings in customers.",
);

export default function BlogPage() {
  return (
    <>
      <JsonLd data={blogIndexData()} />
      <JsonLd data={faqData(blogFaqs)} />
      <PageHero
        crumbs={[{ href: "/blog", label: "Blog" }]}
        title="Website guides for small businesses"
        intro="Straight answers on design, prices, search engines, bookings and online stores, from the team that builds them."
        photo={
          <Picture
            name="hero-founder"
            alt="A founder working at a shared table with a laptop"
            priority
            sizes="(max-width: 700px) 100vw, 54vw"
          />
        }
      />
      <section className="blogwrap">
        <div className="w">
          <h2>Guides by service</h2>
          <p className="lead">
            One guide for each kind of website we build, with what to plan and
            what it costs.
          </p>
          <BlogCards items={postsIn("service")} wide />
          <p className="costlink">
            Wondering about price? Read{" "}
            <Link href="/guides/small-business-website-cost">
              how much a small business website costs
            </Link>
            .
          </p>
        </div>
      </section>
      <section className="blogwrap alt">
        <div className="w">
          <h2>Guides by business type</h2>
          <p className="lead">
            What a website needs for the kind of business you run and the
            customers you serve.
          </p>
          <BlogCards items={postsIn("audience")} />
          <div className="acts">
            <QuoteLink>Get a quote</QuoteLink>
            <WhatsAppLink className="btn line">Ask on WhatsApp</WhatsAppLink>
          </div>
        </div>
      </section>
      <FaqSection title="Website questions, answered" items={blogFaqs} />
    </>
  );
}
