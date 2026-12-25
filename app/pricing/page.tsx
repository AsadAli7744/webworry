import type { Metadata } from "next";
import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { Plans } from "@/components/Plans";
import { pricingFaqs } from "@/data/faqs";
import { pageMetadata } from "@/data/metadata";
import { packagesData } from "@/data/structured";

export const metadata: Metadata = pageMetadata(
  "/pricing",
  "Website Design Packages and Prices",
  "Website design packages at $100, $249 and $499, ready in 3, 5 or 8 days. Compare pages, features, revisions and support, and see what you pay for separately.",
);

export default function PricingPage() {
  return (
    <>
      <JsonLd data={packagesData} />
      <PageHero
        crumbs={[{ href: "/pricing", label: "Pricing" }]}
        className="tall"
        title="Website design packages, priced by pages"
        intro="Three fixed packages for most small businesses, and a custom quote for anything bigger."
      />
      <Plans heading={false} />

      <p className="w readmore">
        Need 6 to 9 pages, or 13 to 25? Tell us which pages you have in mind.
        We’ll suggest the closest package and confirm the price before anything
        starts.
      </p>

      <section className="sep">
        <div className="w">
          <div className="g">
            <h2>Two things you pay for separately</h2>
            <div>
              <h3>Your domain</h3>
              <p>
                The web address people type in. You buy it in your own name, so
                it always belongs to you.
              </p>
            </div>
            <div>
              <h3>Your hosting</h3>
              <p>
                The service that keeps your website online. We’ll tell you what
                you need before you buy anything.
              </p>
            </div>
          </div>
        </div>
      </section>

      <p className="w readmore">
        Comparing options? Read our guide to{" "}
        <Link href="/guides/small-business-website-cost">
          what a small business website costs
        </Link>
        , or see{" "}
        <Link href="/compare">
          how we compare with Wix, Squarespace and WordPress
        </Link>
        .
      </p>

      <FaqSection title="Questions about price" items={pricingFaqs} />
    </>
  );
}
