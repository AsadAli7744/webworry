import type { Metadata } from "next";
import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { Plans } from "@/components/Plans";
import { WhatsAppLink } from "@/components/links";
import { pricingFaqs } from "@/data/faqs";
import { pageMetadata } from "@/data/metadata";
import { packagesData } from "@/data/structured";
import { comparison, packages } from "@/data/packages";
import { site } from "@/data/site";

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

      <section className="tbl">
        <div className="w">
          <h2>What each package covers</h2>
          <table>
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr">Feature</span>
                </th>
                {packages.map((item) => (
                  <th scope="col" key={item.name}>
                    {item.name}
                    <span>{item.price}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.values.map((value, index) => (
                    <td key={packages[index].name}>
                      {typeof value === "string" ? (
                        value
                      ) : value ? (
                        "Yes"
                      ) : (
                        <span className="no">
                          <span aria-hidden="true">–</span>
                          <span className="sr">Not included</span>
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="note">
            Need 6 to 9 pages, or 13 to 25? Tell us which pages you have in
            mind. We’ll suggest the closest package and confirm the price before
            anything starts.
          </p>
          <WhatsAppLink className="btn order">
            <span>
              Order now on WhatsApp:{" "}
              <span className="nobr">{site.whatsapp.display}</span>
            </span>
          </WhatsAppLink>
        </div>
      </section>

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
