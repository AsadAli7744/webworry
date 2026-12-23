import type { Metadata } from "next";
import Link from "next/link";
import { QuoteLink, WhatsAppLink } from "@/components/links";
import { PageHero } from "@/components/PageHero";
import { Picture } from "@/components/Picture";
import { Process } from "@/components/Process";
import { pageMetadata } from "@/data/metadata";
import type { ImageName } from "@/data/images";
import { serviceBySlug, serviceGroups } from "@/data/services";

/** One site mockup per service, so no picture repeats on this page. */
const serviceImages: Record<string, { name: ImageName; alt: string }> = {
  "small-business-websites": {
    name: "clinic-desk",
    alt: "Concept website for a family clinic on a computer screen",
  },
  "ecommerce-website-design": {
    name: "store-desk",
    alt: "Concept online candle store on a computer screen",
  },
  "startup-website-design": {
    name: "startup-desk",
    alt: "Concept startup website on a computer screen",
  },
  "booking-websites": {
    name: "barber-desk",
    alt: "Concept barber shop website with booking on a computer screen",
  },
  "menu-and-catalog-websites": {
    name: "restaurant-desk",
    alt: "Concept restaurant website with a menu on a computer screen",
  },
  "seo-friendly-websites": {
    name: "furniture-desk",
    alt: "Concept furniture maker website on a computer screen",
  },
  "website-redesign": {
    name: "law-desk",
    alt: "Concept law firm website on a computer screen",
  },
  "website-repairs-and-updates": {
    name: "florist-desk",
    alt: "Concept florist website on a computer screen",
  },
};

const groupLeads: Record<string, string> = {
  "Get online": "A new website built around how your customers look for you.",
  "Make it do more":
    "Add bookings, menus or search setup to your website.",
  "Improve what you have":
    "Already have a website? We redesign it or fix what is wrong.",
};

export const metadata: Metadata = pageMetadata(
  "/services",
  "Website Design Services for Small Business",
  "Website design services for small businesses and startups: new websites, online stores, booking pages, redesigns, repairs and SEO setup, from $100.",
);

/** Keeps names like Google capitalised in the middle of a sentence. */
const lowerFirst = (title: string) =>
  title.startsWith("Google")
    ? title
    : title.charAt(0).toLowerCase() + title.slice(1);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/services", label: "Services" }]}
        title="Website design services for small businesses"
        intro="Start from nothing, add what’s missing, or fix what you have. Every service is priced before the work begins."
        actions={
          <>
            <QuoteLink>Get a quote</QuoteLink>
            <WhatsAppLink className="btn ghost">WhatsApp us</WhatsAppLink>
          </>
        }
        visual={
          <div className="fan">
            <Picture
              name="florist-phone"
              alt="Concept florist website on a phone"
              priority
            />
            <Picture
              name="store-phone"
              alt="Concept online store on a phone"
              priority
            />
            <Picture
              name="clinic-phone"
              alt="Concept clinic website on a phone"
              priority
            />
          </div>
        }
      />
      <div className="w">
        {serviceGroups.map((group) => {
          const items = group.slugs.map(serviceBySlug);
          return (
            <section className="group" key={group.title}>
              <h2>{group.title}</h2>
              <p className="glead">{groupLeads[group.title]}</p>
              <ul className={`scards${items.length === 2 ? " two" : ""}`}>
                {items.map((service) => (
                  <li key={service.slug}>
                    <Link
                      className="pic"
                      href={`/services/${service.slug}`}
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      <Picture
                        name={serviceImages[service.slug].name}
                        alt={serviceImages[service.slug].alt}
                        sizes="(max-width: 700px) 100vw, (max-width: 1180px) 50vw, 400px"
                      />
                    </Link>
                    <div className="body">
                      <h3>
                        <Link href={`/services/${service.slug}`}>
                          {service.title}
                        </Link>
                      </h3>
                      <p>{service.summary}</p>
                      <ul className="ticks">
                        {service.points.slice(0, 3).map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                      <p className="good">
                        <b>Good for</b> {service.goodFor}
                      </p>
                      <Link
                        className="more"
                        href={`/services/${service.slug}`}
                      >
                        More about {lowerFirst(service.title)}
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      <Process />
    </>
  );
}
