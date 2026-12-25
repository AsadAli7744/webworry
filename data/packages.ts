/** Packages, prices and what each one includes. */
export type PackageName = "Basic" | "Standard" | "Premium";

export type Package = {
  name: PackageName;
  price: string;
  pages: string;
  shortPages: string;
  /** Counted from when we have the content and the advance payment. */
  delivery: string;
  summary: string;
  includes: string[];
  popular?: boolean;
};

export const packages: Package[] = [
  {
    name: "Basic",
    price: "$100",
    pages: "3 to 5 pages",
    shortPages: "3 to 5 pages",
    delivery: "3 days",
    summary: "For a business that needs a proper home online.",
    includes: [
      "Custom layout for phones and computers",
      "Contact form, WhatsApp and call buttons",
      "Social links, Google Map and SSL setup",
      "2 rounds of revisions",
      "7 days of free support",
    ],
  },
  {
    name: "Standard",
    price: "$249",
    pages: "10 to 12 pages",
    shortPages: "10 to 12",
    delivery: "5 days",
    summary: "For showing everything you offer in detail.",
    popular: true,
    includes: [
      "Everything in Basic, with a fully custom design",
      "Booking or quote form, gallery, menu or team",
      "Blog, on-page SEO and Google Analytics",
      "4 rounds of revisions",
      "30 days of free support",
    ],
  },
  {
    name: "Premium",
    price: "$499",
    pages: "Up to 25 pages",
    shortPages: "Up to 25",
    delivery: "8 days",
    summary: "For stores, larger ranges and growing companies.",
    includes: [
      "Everything in Standard, with a premium custom design",
      "Online store, cart and payment gateway",
      "30 products uploaded, and advanced SEO",
      "6 rounds of revisions",
      "90 days of free support",
    ],
  },
];

export const packageTerms =
  "Delivery starts once we have your content and advance payment. Domain, hosting and paid plugin or gateway fees are not included.";

export const priceOf = (name: PackageName) =>
  packages.find((item) => item.name === name)!.price;

/** Rows of the comparison table, in the order Basic, Standard, Premium. */
export const comparison: { label: string; values: (string | boolean)[] }[] = [
  { label: "Pages", values: ["3 to 5", "10 to 12", "Up to 25"] },
  { label: "Delivery", values: ["3 days", "5 days", "8 days"] },
  {
    label: "Design",
    values: ["Custom layout", "Fully custom", "Premium custom"],
  },
  { label: "Mobile friendly", values: [true, true, true] },
  { label: "WhatsApp and call buttons", values: [true, true, true] },
  { label: "Social links and Google Map", values: [true, true, true] },
  { label: "SSL security setup", values: [true, true, true] },
  { label: "Contact form", values: [true, true, true] },
  { label: "Booking or quote form", values: [false, true, true] },
  { label: "Gallery, menu or team", values: [false, true, true] },
  { label: "Testimonials and FAQ", values: [false, true, true] },
  { label: "Blog setup", values: [false, true, true] },
  { label: "SEO", values: ["Page titles", "On-page", "Advanced"] },
  { label: "Google Analytics", values: [false, true, true] },
  { label: "Online store and cart", values: [false, false, true] },
  { label: "Payment gateway", values: [false, false, true] },
  { label: "Product upload", values: [false, false, "30 products"] },
  { label: "Revisions", values: ["2 rounds", "4 rounds", "6 rounds"] },
  { label: "Free support", values: ["7 days", "30 days", "90 days"] },
];
