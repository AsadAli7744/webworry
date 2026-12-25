import type { Service } from "./services";

/** Service pages for one type of business. They live under /services too. */
export const trades: Service[] = [
  {
    slug: "restaurant-website-design",
    title: "Restaurant websites",
    summary: "Menu, hours and table requests, easy to use on a phone.",
    points: [
      "Your menu as a real page, with prices",
      "Table requests or a link to your booking service",
      "Hours, address and directions up front",
    ],
    goodFor: "Restaurants, cafes, bakeries, bars and food trucks",
    seo: {
      title: "Restaurant Website Design from $100",
      description:
        "Restaurant website design with a menu people can read on a phone, table requests, hours and directions. Packages from $100, agreed before work starts.",
    },
    headline: "Restaurant website design that gets people to the table",
    intro:
      "Hungry people check the food, the menu and how to get a table. We put all three within a tap, on the phone they’re holding.",
    sections: [
      {
        title: "A menu that isn’t a PDF",
        text: "Dishes, prices and dietary notes go on a proper page, grouped the way people order. It fits a phone screen, search engines can read it, and the same link works in your Instagram bio and on a QR code at the table.",
      },
      {
        title: "Tables, orders and private events",
        text: "Take table requests through a form, or send people to the booking or delivery service you already use. If you host parties, they get a page of their own with a form that asks for the date and number of guests.",
      },
      {
        title: "One place or several",
        text: "Each location can have its own page with its own hours, phone number, map link and menu. That saves customers from calling the wrong branch, and gives each address something to show in local searches.",
      },
    ],
    price:
      "A small site with one menu can fit the Basic package at $100. Booking forms, several menus or a gallery need the Standard package at $249 for 10 to 12 pages. Booking and delivery services charge their own fees.",
    concepts: ["restaurant", "store", "florist"],
    faqs: [
      {
        question: "Can customers order food through the website?",
        answer:
          "Yes. We can link to the ordering or delivery service you use. Taking orders and payments on your own website needs the Premium package at $499, which includes a cart and payment gateway.",
      },
      {
        question: "Can you use the menu we already have?",
        answer:
          "Yes. Send a PDF, a photo or a document and we’ll set it out as a page. Please check the prices and allergen notes before it goes live.",
      },
      {
        question: "What if our menu changes every week?",
        answer:
          "Tell us at the start. We’ll plan the menu page around how often it changes and agree how updates will work.",
      },
    ],
    related: [
      "menu-and-catalog-websites",
      "booking-websites",
      "website-redesign",
    ],
  },
  {
    slug: "law-firm-website-design",
    title: "Law firm websites",
    summary: "Practice areas, attorneys and a clear way to ask for help.",
    points: [
      "A page for each main practice area",
      "Attorney profiles with a real photo",
      "A consultation request form",
    ],
    goodFor: "Solo attorneys and small law firms",
    seo: {
      title: "Law Firm Website Design for Small Firms",
      description:
        "Law firm website design for solo attorneys and small firms: practice area pages, attorney profiles and consultation requests. 10 to 12 pages for $249.",
    },
    headline: "Law firm website design for solo attorneys and small firms",
    intro:
      "Someone looking for a lawyer is often worried and comparing several at once. We help them see quickly whether you handle their problem and how to reach you.",
    sections: [
      {
        title: "A page for each kind of case",
        text: "A person facing a custody dispute isn’t looking for a list of twelve services. Each main practice area gets its own page that explains, in everyday words, who you help and what happens first.",
      },
      {
        title: "Show who will answer the phone",
        text: "People hire a person. A good portrait, bar admissions, languages spoken and a short background do more than stock photos of a gavel. We set out a profile page for each attorney.",
      },
      {
        title: "Your wording, your approval",
        text: "Rules on lawyer advertising differ from state to state. We design and build the pages, and you approve every claim, testimonial and disclaimer before launch. We don’t give advice on advertising rules.",
      },
    ],
    price:
      "Most small firms fit the Standard package at $249 for 10 to 12 pages, which has room for practice areas, profiles and a request form. A firm with many locations or practice areas may need Premium at $499.",
    concepts: ["law", "clinic", "startup"],
    faqs: [
      {
        question: "Can the form collect details about a case?",
        answer:
          "We suggest asking only for a name, contact details and the type of matter. Confidential details are better shared after you’ve checked for conflicts, and the form can say so.",
      },
      {
        question: "Do you write the legal content?",
        answer:
          "We can organize and tidy your text. Anything that states the law should be written or checked by you.",
      },
      {
        question: "Can we add practice areas later?",
        answer:
          "Yes. The structure leaves room for more pages, and we quote additions separately.",
      },
    ],
    related: [
      "accountant-website-design",
      "small-business-websites",
      "seo-friendly-websites",
    ],
  },
  {
    slug: "accountant-website-design",
    title: "Accountant websites",
    summary: "Services, fees and deadlines explained without the jargon.",
    points: [
      "A page for each main service",
      "Who you work with, and how",
      "An appointment request form",
    ],
    goodFor: "CPAs, bookkeepers, tax preparers and small practices",
    seo: {
      title: "Accountant Website Design for Small Practices",
      description:
        "Accountant website design for CPAs, bookkeepers and tax preparers. Clear service pages, team profiles and appointment requests. 10 to 12 pages for $249.",
    },
    headline: "Accountant website design for small practices",
    intro:
      "New clients want to know whether you handle their situation, what it’s likely to cost and what to send you. We answer that before the first call.",
    sections: [
      {
        title: "Services in your clients’ words",
        text: "Owners search for help with payroll, a late tax return or messy books. We give bookkeeping, tax, payroll and advisory work separate pages, named the way clients would ask for them.",
      },
      {
        title: "Ready for the busy months",
        text: "A page listing what to bring, key dates and your current availability can answer the questions that fill your inbox in tax season. You supply the dates and we make them easy to find.",
      },
      {
        title: "Keep documents somewhere safe",
        text: "Tax papers and Social Security numbers don’t belong in a website contact form. If you use a client portal, we put a clear link to it in the menu, and the form asks only for contact details.",
      },
    ],
    price:
      "A new practice can start with the Basic package at $100 for 3 to 5 pages. Separate service pages and an appointment form need the Standard package at $249 for 10 to 12 pages.",
    concepts: ["law", "startup", "clinic"],
    faqs: [
      {
        question: "Can you link to our client portal?",
        answer:
          "Yes. Send us the address and we’ll place it in the menu, so existing clients don’t have to search for it.",
      },
      {
        question: "Should we show our fees?",
        answer:
          "A starting price or a typical range helps people decide whether to call. If every job is different, explain what affects the price.",
      },
      {
        question: "Can you redesign the website we have now?",
        answer:
          "Yes. Send the link and we’ll quote it, including which pages to keep and which addresses need redirects.",
      },
    ],
    related: [
      "law-firm-website-design",
      "small-business-websites",
      "website-redesign",
    ],
  },
];
