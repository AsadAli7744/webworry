export type Faq = { question: string; answer: string };

export const homeFaqs: Faq[] = [
  {
    question: "What do I get for $100?",
    answer:
      "A designed and built website of 3 to 5 pages, such as home, about, services and contact. It works on phones, with a contact form, WhatsApp and call buttons, social links and a Google Map. You also get 2 rounds of revisions and 7 days of free support.",
  },
  {
    question: "Are the domain and hosting included?",
    answer:
      "No. Your domain (the web address) and hosting are separate costs that you pay directly, on top of the package price. We’ll tell you what you need before you buy anything.",
  },
  {
    question: "What do you need from me?",
    answer:
      "Your business name, what you sell, your contact details and any photos or logo you have. If you’re missing something, tell us and we’ll work out what to do.",
  },
  {
    question: "I already have a website. Can you change it?",
    answer:
      "Yes. We take on redesigns, new pages and repairs. Send us the link and what you’d like to change, and we’ll quote it.",
  },
  {
    question: "What if I need more than 25 pages?",
    answer:
      "We’ll prepare a custom quote. The same goes for larger stores and special features.",
  },
  {
    question: "Do you work with businesses outside the US?",
    answer:
      "Yes. Most of our work is aimed at businesses in the US, but we take on clients anywhere. We work online and over WhatsApp, so distance isn’t a problem.",
  },
];

export const pricingFaqs: Faq[] = [
  {
    question: "How long does it take?",
    answer:
      "3 days for Basic, 5 days for Standard and 8 days for Premium. The time starts once we have your content and advance payment.",
  },
  {
    ...homeFaqs[1],
    answer: `${homeFaqs[1].answer} Fees for paid plugins and payment gateways are separate too.`,
  },
  {
    question: "What happens if I need more changes?",
    answer:
      "Basic includes 2 rounds of revisions, Standard 4 and Premium 6. Changes after that are quoted separately.",
  },
  {
    question: "What counts as a page?",
    answer:
      "Each separate address on your website, such as your home page, menu or contact page. One long page with several sections counts as one.",
  },
  {
    question: "What if I need 7 pages?",
    answer:
      "Tell us which pages you have in mind. We’ll suggest the package that suits them and confirm the price before anything starts.",
  },
  {
    question: "How much is a change to my existing website?",
    answer:
      "It depends on the change, so we quote it separately. Send us the link and a short note about what you’d like done.",
  },
  homeFaqs[4],
];

/** On the cost guide. Moved from the blog article that covered the same topic. */
export const costFaqs: Faq[] = [
  {
    question: "What is the cheapest way to get a professional website?",
    answer:
      "Start with only the pages you need. A 3 to 5 page website covers home, about, services and contact, which is enough for many small businesses. Our Basic package for that is $100.",
  },
  {
    question: "Will I be asked to pay more once work has started?",
    answer:
      "The price is agreed before work starts. If you later ask for something outside what was agreed, we tell you the cost before we do it.",
  },
  {
    question: "What if I need something between two packages?",
    answer:
      "Tell us which pages you have in mind. We suggest the package that fits and confirm the price before anything starts.",
  },
  {
    question: "How much does it cost to change an existing website?",
    answer:
      "It depends on the change, so it is quoted separately. Send us the link and a short note on what you would like done.",
  },
];
