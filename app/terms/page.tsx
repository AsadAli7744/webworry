import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/data/metadata";
import { site } from "@/data/site";

export const metadata: Metadata = pageMetadata(
  "/terms",
  "Terms of Service",
  "The terms that apply when you use the WebWorry website or order website design from us: quotes, revisions, ownership, domains and hosting.",
);

/** The terms from the previous website, with the details of the current packages. */
export default function TermsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/terms", label: "Terms" }]}
        title="Terms of service"
        intro="What applies when you use this website or order a website from us."
      />
      <div className="w">
        <div className="text">
          <p>
            <small>Last updated: December 2026</small>
          </p>
          <h2>Services and quotes</h2>
          <p>
            Prices shown on this website are starting prices. The final scope,
            deliverables, timeline and price for each project are confirmed in a
            written quote before work begins.
          </p>
          <h2>Delivery and payment</h2>
          <p>
            Delivery time starts once we have your content and advance payment.
            Delivery times for each package are on the{" "}
            <Link href="/pricing">pricing page</Link>.
          </p>
          <h2>Domains and hosting</h2>
          <p>
            Domain registration, hosting, paid plugins, payment gateway fees and
            other third-party tools are separate costs unless your written quote
            states otherwise.
          </p>
          <h2>Revisions</h2>
          <p>
            The Basic package includes 2 rounds of revisions, Standard 4 and
            Premium 6. Additional changes can be quoted separately.
          </p>
          <h2>Free support</h2>
          <p>
            Free support lasts 7 days with Basic, 30 days with Standard and 90
            days with Premium.
          </p>
          <h2>Ownership</h2>
          <p>
            Ownership of deliverables and access arrangements are agreed in your
            project quote and handed over as described there.
          </p>
          <h2>No guarantees on rankings</h2>
          <p>
            We build websites with good search engine practice, but rankings
            depend on many factors outside our control, so we can’t guarantee
            any specific position or traffic.
          </p>
          <h2>Contact</h2>
          <p>
            Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </div>
      </div>
    </>
  );
}
