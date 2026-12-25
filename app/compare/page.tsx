import type { Metadata } from "next";
import Link from "next/link";
import { QuoteLink, WhatsAppLink } from "@/components/links";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/data/metadata";
import { packages } from "@/data/packages";

export const metadata: Metadata = pageMetadata(
  "/compare",
  "WebWorry vs Wix, Squarespace and WordPress",
  "Build a website yourself with Wix, Squarespace or WordPress, or have it built for you? Compare cost, time and control, and see when each one fits.",
);

const rows = [
  {
    label: "Who builds it",
    values: ["You, with an online editor", "You, or someone you hire", "We do"],
  },
  {
    label: "How you pay",
    values: [
      "A subscription for as long as the site is live",
      "The software is free. You pay for hosting, and for some themes and plugins",
      `One price, from ${packages[0].price} to ${packages[2].price}, plus your own domain and hosting`,
    ],
  },
  {
    label: "Your time",
    values: [
      "Days or weeks of evenings",
      "More, because there’s more to set up",
      "Sending us your details and checking the result",
    ],
  },
  {
    label: "Updates and security",
    values: [
      "Handled by the company",
      "Yours to look after",
      `Free support for ${packages[0].name} to ${packages[2].name}: 7 to 90 days. Later changes are quoted per job`,
    ],
  },
  {
    label: "Changing it yourself",
    values: [
      "Easy",
      "Easy once it’s set up",
      "Tell us before we start if you need this",
    ],
  },
];

export default function ComparePage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/compare", label: "Compare" }]}
        title="WebWorry vs Wix, Squarespace and WordPress"
        intro="You can build a website yourself or have one built for you. Here is how the choices differ, and when we’re not the right one."
        actions={
          <>
            <QuoteLink>Get a quote</QuoteLink>
            <WhatsAppLink className="btn ghost">WhatsApp us</WhatsAppLink>
          </>
        }
      />
      <section className="tbl vs">
        <div className="w">
          <h2>Side by side</h2>
          <div
            className="scroll"
            tabIndex={0}
            role="region"
            aria-label="Comparison table"
          >
            <table>
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr">Question</span>
                  </th>
                  <th scope="col">Wix or Squarespace</th>
                  <th scope="col">WordPress</th>
                  <th scope="col">WebWorry</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {row.values.map((value) => (
                      <td key={value}>{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="note">
            WordPress here means the free software you host yourself. Wix,
            Squarespace and WordPress belong to their owners, and we’re not
            connected with them.
          </p>
        </div>
      </section>
      <div className="w">
        <div className="text">
          <h2>Choose Wix or Squarespace if</h2>
          <p>
            You enjoy doing it yourself, you want to change the site often, and
            a monthly fee suits you better than one payment. Both include
            hosting, so there’s less to arrange.
          </p>
          <h2>Choose WordPress if</h2>
          <p>
            You publish a lot, or you need features that depend on particular
            plugins, and someone will keep the software up to date.
          </p>
          <h2>Choose us if</h2>
          <p>
            You’d rather run your business than learn an editor, and you want to
            know the price first. See the{" "}
            <Link href="/pricing">website design packages</Link>, or read{" "}
            <Link href="/guides/small-business-website-cost">
              what a small business website costs
            </Link>
            . Comparing people instead? Here is{" "}
            <Link href="/blog/choosing-a-website-designer-for-us-small-business">
              how to choose a website designer
            </Link>
            .
          </p>
          <h2>Already started with one of them?</h2>
          <p>
            Send us the link. We’ll tell you whether a{" "}
            <Link href="/services/website-repairs-and-updates">
              few repairs
            </Link>{" "}
            or a <Link href="/services/website-redesign">redesign</Link> makes
            more sense.
          </p>
        </div>
      </div>
    </>
  );
}
