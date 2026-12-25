import type { BlogPost } from "./blogTypes";

const date = "2026-12-23";

/** Articles written for the kinds of business and places we build for. */
export const audiencePosts: BlogPost[] = [
  {
    slug: "website-for-restaurants-and-cafes",
    cover: { kind: "photo", name: "hero-cafe", alt: "A cafe owner taking an order on a tablet while on the phone" },
    title: "Website for a restaurant or cafe: what diners look for",
    seoTitle: "Restaurant and Cafe Website: What Diners Look For",
    description:
      "What a restaurant or cafe website needs: the menu, hours, location, photos and an easy way to book, plus mistakes that send hungry customers elsewhere.",
    keyword: "restaurant website design",
    keywords: [
      "restaurant website design",
      "cafe website design",
      "website for restaurant",
      "bakery website",
    ],
    group: "audience",
    service: "restaurant-website-design",
    published: date,
    updated: "2026-12-25",
    intro:
      "People choosing where to eat check the food, the menu and how to get a table, usually on a phone and often in a hurry. A good restaurant or cafe website answers all three on the first screen.",
    sections: [
      {
        title: "Lead with the food",
        paragraphs: [
          "Use one large, appetizing photo of your real food, then a single clear button: book a table, see the menu or order. A cluttered home page costs you hungry visitors.",
        ],
      },
      {
        title: "Make the menu a real page",
        paragraphs: [
          "Menus are the most visited pages on food websites. Publish yours as text with prices, not only as a PDF, so it loads fast on phones and can be found on Google.",
        ],
      },
      {
        title: "Put the practical details up front",
        paragraphs: ["Visitors want these without searching."],
        list: [
          "Opening hours, including holidays.",
          "Address, a map and parking or transit notes.",
          "A phone number that dials with one tap.",
          "Dietary options and allergen information.",
          "How to book, order or ask about events.",
        ],
      },
      {
        title: "Make booking easy",
        paragraphs: [
          "A table request form or a link to your booking tool should sit next to the menu. If you take bookings by phone only, say so, and show the number prominently.",
        ],
      },
      {
        title: "Keep it honest and current",
        paragraphs: [
          "Update dishes, prices and hours the moment they change. Only show reviews you can link back to a real source. Most cafe and restaurant sites fit our Standard package at $249 for 10 to 12 pages, and a simple single-menu site fits Basic at $100.",
        ],
      },
    ],
    next: "If you want it built for you, see our [restaurant website design](/services/restaurant-website-design).",
    faqs: [
      {
        question: "What should a restaurant website include?",
        answer:
          "The menu with prices, opening hours, address and map, a phone number, photos of your food and an easy way to book or order.",
      },
      {
        question: "Do I need online ordering on my restaurant website?",
        answer:
          "Only if you offer takeout or delivery. If you do, link to your ordering service from the home page and the menu.",
      },
      {
        question: "How do I get my restaurant found on Google?",
        answer:
          "Keep your Google Business Profile accurate, publish the menu as text on your site and use your cuisine and location in page titles and headings.",
      },
      {
        question: "How much does a restaurant website cost?",
        answer:
          "A simple single-menu site can fit our Basic package at $100. Several menus, a gallery or event pages suit the Standard package at $249.",
      },
      {
        question: "Can a small cafe or bakery use the same approach?",
        answer:
          "Yes. A cafe or bakery needs the same few things: what you sell, prices, hours, location and how to reach you.",
      },
    ],
    related: ["restaurant-menu-page-guide", "online-booking-for-local-businesses", "seo-for-a-new-business-website"],
  },
  {
    slug: "website-for-salons-and-barbers",
    cover: { kind: "devices", concept: "barber" },
    title: "Website for a salon or barber shop that fills your chairs",
    seoTitle: "Salon and Barber Website That Fills Your Chairs",
    description:
      "What a salon or barber website needs: services and prices, photos of your work, booking and location, so new customers choose you before they visit.",
    keyword: "salon website design",
    keywords: [
      "salon website design",
      "barber shop website",
      "hair salon website",
      "website for beauty business",
    ],
    group: "audience",
    service: "booking-websites",
    published: date,
    updated: "2026-12-25",
    intro:
      "Most people choose a salon or barber by looking at the work and checking how easy it is to book. Your website should make both of those quick.",
    sections: [
      {
        title: "Show your real work",
        paragraphs: [
          "A gallery of your own cuts, colors and treatments is the most persuasive thing on the site. Use clear, well-lit photos you have the right to use, and ask clients before showing their faces.",
        ],
      },
      {
        title: "List services with prices",
        paragraphs: [
          "People want to know what a cut or color costs and how long it takes. A price list, or at least “from” prices, answers that without a call. Group services under simple headings.",
        ],
      },
      {
        title: "Make booking one tap",
        paragraphs: [
          "Put a booking button at the top of every page. It can lead to a request form or to your booking software. On a phone, the whole journey should take under a minute.",
        ],
      },
      {
        title: "Introduce the team",
        paragraphs: [
          "A short line about each stylist or barber, with a photo and their specialties, helps customers pick someone and arrive more comfortable.",
        ],
      },
      {
        title: "Make it easy to find you",
        paragraphs: [
          "Show the address, map, parking, hours and phone number. Keep your Google Business Profile matching your website. Salon sites usually fit our Standard package at $249, and booking forms are part of it.",
        ],
      },
    ],
    next: "See how our [booking websites](/services/booking-websites) handle appointment requests.",
    faqs: [
      {
        question: "What should a salon website include?",
        answer:
          "Services with prices, photos of your work, your team, booking, address, hours and contact details.",
      },
      {
        question: "Should a barber shop have online booking?",
        answer:
          "It helps, especially outside opening hours. A request form is the simplest option, and a booking system suits shops with a full calendar.",
      },
      {
        question: "Can I link my Instagram to my salon website?",
        answer:
          "Yes. You can link your profile, and show recent photos on the site. Keep a gallery on the site itself, so it doesn’t depend on one platform.",
      },
      {
        question: "How much does a salon website cost?",
        answer:
          "Most salon and barber websites fit our Standard package at $249 for 10 to 12 pages, including a booking or quote form. A very simple site fits Basic at $100.",
      },
      {
        question: "How do I get new customers from Google?",
        answer:
          "Keep your Google Business Profile accurate, use your area and services in page titles and headings, and make sure the site works well on phones.",
      },
    ],
    related: ["online-booking-for-local-businesses", "seo-for-a-new-business-website", "website-for-gyms-and-fitness-studios"],
  },
  {
    slug: "website-for-clinics-and-dental-practices",
    cover: { kind: "devices", concept: "clinic" },
    title: "Website for a clinic or dental practice: build trust before the first visit",
    seoTitle: "Clinic and Dental Practice Website: Build Trust",
    description:
      "What a clinic or dental practice website needs: services, team, hours, how to book and clear information that helps new patients feel at ease.",
    keyword: "clinic website design",
    keywords: [
      "clinic website design",
      "dental practice website",
      "doctor website",
      "pet clinic website",
    ],
    group: "audience",
    service: "small-business-websites",
    published: date,
    updated: "2026-12-25",
    intro:
      "Choosing a clinic is a decision about trust. New patients want to know what you treat, who they will see and how to book, and they want to feel calm doing it. Clear, honest pages help.",
    sections: [
      {
        title: "Explain what you treat",
        paragraphs: [
          "Give each main treatment or service its own page, in plain words. Say who it is for, what to expect and what the first visit involves. Avoid jargon without an explanation.",
        ],
      },
      {
        title: "Introduce the people",
        paragraphs: [
          "A photo, name and short background for each practitioner reduces nerves. Include qualifications and registration details where they apply.",
        ],
      },
      {
        title: "Make booking and contact simple",
        paragraphs: [
          "Show opening hours, phone, address, parking and accessibility details clearly. A booking request form should ask only for the basics. Keep medical details out of a basic web form and collect them when you speak with the patient.",
        ],
      },
      {
        title: "Answer the questions people hesitate to ask",
        paragraphs: ["A short frequently asked questions page helps."],
        list: [
          "Do you accept new patients?",
          "What payment or insurance do you accept?",
          "What should I bring to my first visit?",
          "What if I need to cancel?",
        ],
      },
      {
        title: "Stay accurate and follow the rules",
        paragraphs: [
          "Health businesses have rules about what they can claim and how they handle personal data. Make sure what you publish is accurate and check your local requirements. Clinic sites often fit our Standard package at $249 for 10 to 12 pages.",
        ],
      },
    ],
    next: "See how our [booking websites](/services/booking-websites) handle appointment requests without asking for medical details.",
    faqs: [
      {
        question: "What should a dental practice website include?",
        answer:
          "Treatments in plain words, your team, hours, address, how to book, what you charge or accept for payment, and answers to common patient questions.",
      },
      {
        question: "Can patients book appointments through the website?",
        answer:
          "Yes. A request form or a link to your booking software both work. Keep a basic form free of medical details.",
      },
      {
        question: "Should a clinic show prices online?",
        answer:
          "Where you can, yes, or at least explain how pricing works and what affects it. It saves calls and sets expectations.",
      },
      {
        question: "Does a veterinary or pet clinic need a different website?",
        answer:
          "The needs are very similar: services, team, hours, emergencies and booking. We tailor the pages to what pet owners ask.",
      },
      {
        question: "How much does a clinic website cost?",
        answer:
          "Most clinic websites fit our Standard package at $249 for 10 to 12 pages. A smaller practice may fit Basic at $100.",
      },
    ],
    related: ["online-booking-for-local-businesses", "small-business-website-pages", "seo-for-a-new-business-website"],
  },
  {
    slug: "website-for-law-firms-and-accountants",
    cover: { kind: "devices", concept: "law" },
    title: "Website for a law firm or accountant: clear, credible and easy to contact",
    seoTitle: "Law Firm and Accountant Websites: What to Include",
    description:
      "How a law firm or accounting practice website earns trust: practice area pages, who you are, plain language and a simple way to start a conversation.",
    keyword: "law firm website design",
    keywords: [
      "law firm website design",
      "accountant website",
      "professional services website",
      "lawyer website",
    ],
    group: "audience",
    service: "law-firm-website-design",
    published: date,
    updated: "2026-12-25",
    intro:
      "Clients hiring a lawyer or accountant want to know you understand their problem and that you are easy to talk to. A professional services website wins them with clarity, not decoration.",
    sections: [
      {
        title: "Give each practice area its own page",
        paragraphs: [
          "Someone with a tax question or a lease dispute wants a page about exactly that. Describe the problem, how you help and what the first step is. Specific pages also give search engines specific things to show.",
        ],
      },
      {
        title: "Use plain language",
        paragraphs: [
          "Explain things the way you would in a first meeting. Define technical terms once and keep sentences short. Clear writing signals that you will be clear with clients too.",
        ],
      },
      {
        title: "Show who you are",
        paragraphs: [
          "Photos, names, backgrounds and qualifications of the people clients will deal with build credibility. Include your license or registration details where they apply.",
        ],
      },
      {
        title: "Make the first step easy",
        paragraphs: [
          "Offer a phone number, an email and a short contact form. Say what happens after someone gets in touch and how quickly you reply. Avoid asking for sensitive information in a basic web form.",
        ],
      },
      {
        title: "Follow the rules for your profession",
        paragraphs: [
          "Legal and accounting bodies have rules on advertising and on what you can promise. Check them before you publish claims. Professional services sites often fit our Standard package at $249 for 10 to 12 pages.",
        ],
      },
    ],
    next: "See what we include in [law firm website design](/services/law-firm-website-design) and [accountant website design](/services/accountant-website-design).",
    faqs: [
      {
        question: "What pages does a law firm website need?",
        answer:
          "A home page, a page for each practice area, an about page with your team, a contact page and a short frequently asked questions page.",
      },
      {
        question: "Should an accountant’s website list prices?",
        answer:
          "If you can, show starting prices or explain how fees are worked out. It filters requests and builds trust.",
      },
      {
        question: "Is a contact form safe for confidential questions?",
        answer:
          "Use the form to start a conversation, not to collect sensitive details. Tell visitors what not to include.",
      },
      {
        question: "How do I get found for local searches?",
        answer:
          "Use your practice areas and location in titles and headings, keep your Google Business Profile accurate and make sure your site works well on phones.",
      },
      {
        question: "How much does a professional services website cost?",
        answer:
          "Most fit our Standard package at $249 for 10 to 12 pages, and a very small practice may fit Basic at $100.",
      },
    ],
    related: ["small-business-website-pages", "seo-for-a-new-business-website", "when-to-redesign-your-website"],
  },
  {
    slug: "website-for-contractors-and-trades",
    cover: { kind: "photo", name: "hero-maker", alt: "A craftsman holding a laptop in his workshop" },
    title: "Website for contractors and trades: win jobs before the phone rings",
    seoTitle: "Contractor and Trades Website: Win More Jobs",
    description:
      "What a contractor website needs: services, areas covered, photos of finished jobs, quick quote requests and a number that rings on one tap.",
    keyword: "contractor website design",
    keywords: [
      "contractor website design",
      "website for tradesmen",
      "plumber website",
      "electrician website",
    ],
    group: "audience",
    service: "booking-websites",
    published: date,
    updated: "2026-12-25",
    intro:
      "When something breaks, people search on their phone and call the first business that looks reliable. A simple, fast website that shows what you do, where you work and how to reach you wins those calls.",
    sections: [
      {
        title: "Put your number first",
        paragraphs: [
          "Show your phone number at the top of every page, as a tap-to-call link on phones. Add a WhatsApp link too. Many customers would rather message than wait on the line.",
        ],
      },
      {
        title: "List the work you do and where",
        paragraphs: [
          "Give each main service its own page, such as repairs, installs and emergency call-outs, and say which areas you cover. Specific pages match specific searches like “boiler repair near me”.",
        ],
      },
      {
        title: "Show finished jobs",
        paragraphs: [
          "Photos of real work, with a line about what you did, prove you can do the job. Before and after pictures are persuasive. Only show work you did and have permission to show.",
        ],
      },
      {
        title: "Make quote requests quick",
        paragraphs: [
          "A short form that asks for the job, the address area and a way to reply is enough. Say how fast you answer. If you are licensed or insured, say so and show the details.",
        ],
      },
      {
        title: "Keep it simple and fast",
        paragraphs: [
          "Most trade websites don’t need many pages. Many fit our Basic package at $100 for 3 to 5 pages. If you offer many services or serve several towns, the Standard package at $249 gives you room for a page of each.",
        ],
      },
    ],
    next: "See what goes into our [small business websites](/services/small-business-websites), including the quote request form.",
    faqs: [
      {
        question: "What should a plumber or electrician website include?",
        answer:
          "Your services, the areas you cover, a tap-to-call number, photos of finished jobs, any license or insurance details and a quick quote form.",
      },
      {
        question: "Do contractors need a website if they get work by word of mouth?",
        answer:
          "It’s worth having one. People who hear your name will still look you up, and a clear site backs up the recommendation.",
      },
      {
        question: "How do I show the areas I cover?",
        answer:
          "List the towns or neighborhoods you serve on your site. For several areas, a page for each helps people and search engines.",
      },
      {
        question: "Can customers send me photos of the problem?",
        answer:
          "That can be arranged with a form, or by asking them to send photos on WhatsApp, which many customers prefer.",
      },
      {
        question: "How much does a trades website cost?",
        answer:
          "Many fit our Basic package at $100 for 3 to 5 pages. Larger sites with a page for each service or area fit Standard at $249.",
      },
    ],
    related: ["small-business-website-pages", "online-booking-for-local-businesses", "website-for-photographers-and-creatives"],
  },
  {
    slug: "choosing-a-website-designer-for-us-small-business",
    cover: { kind: "photo", name: "contact", alt: "A shop owner at her door next to an open sign" },
    title: "Choosing a website designer for your US small business: what to check",
    seoTitle: "How to Choose a Small Business Website Designer",
    description:
      "How US small businesses can choose a website designer: fixed prices, who owns the site, domain and hosting, communication and the questions to ask first.",
    keyword: "website designer for small business USA",
    keywords: [
      "website designer for small business USA",
      "hire a web designer",
      "affordable website design USA",
      "web design company small business",
    ],
    group: "audience",
    published: date,
    updated: "2026-12-25",
    intro:
      "Hiring a website designer is easier when you know what to ask. These checks apply to any designer, whether they are down the road or work online from another country, as we do for businesses across the US.",
    sections: [
      {
        title: "Get a fixed price in writing",
        paragraphs: [
          "Ask what is included, how many pages, and what extra changes cost. A written quote before work starts avoids surprises. Our prices are agreed before work starts, from $100 for 3 to 5 pages.",
        ],
      },
      {
        title: "Ask who owns the site",
        paragraphs: [
          "You should own your website, your domain name and your content. Check that the domain is registered in your name and that you have the log-in details.",
        ],
      },
      {
        title: "Understand domain and hosting costs",
        paragraphs: [
          "The domain (your web address) and hosting (the service that keeps the site online) are usually separate from the design price. Ask what they cost each year and who pays them. With us, you pay them directly.",
        ],
      },
      {
        title: "Look at their own work and how they communicate",
        paragraphs: [
          "Look at examples, and ask for the links of live sites where you can. Notice how quickly and clearly they answer. If they are in another country, check that they schedule around your hours and that you have a simple way to reach them, such as email or WhatsApp.",
        ],
      },
      {
        title: "Ask about phones and search",
        paragraphs: [
          "Most visitors will use a phone, so ask how the phone version is designed. Ask what basic search engine setup is included, such as page titles, descriptions and a sitemap.",
        ],
      },
    ],
    next: "To check us against the same list, start with our [small business websites](/services/small-business-websites) and our [prices](/pricing).",
    faqs: [
      {
        question: "Can a website designer outside the US build a site for my US business?",
        answer:
          "Yes. Web design is done online. What matters is clear communication, a written quote and a designer who understands your customers. We work remotely with US businesses and take clients worldwide.",
      },
      {
        question: "How much should a small business website cost?",
        answer:
          "Prices range widely. Our packages are $100 for 3 to 5 pages, $249 for 10 to 12 and $499 for up to 25, with prices agreed before work starts. Domain and hosting are separate.",
      },
      {
        question: "What should I have ready before I contact a designer?",
        answer:
          "Your business name, what you sell, your contact details, any photos or logo you have and examples of websites you like.",
      },
      {
        question: "Who should own my domain name?",
        answer:
          "You should. Register it in your own name, or make sure it is transferred to you, so you can always move the site.",
      },
      {
        question: "How do I contact WebWorry?",
        answer:
          "Use the quote form on our contact page, email hello@webworry.com or message us on WhatsApp.",
      },
    ],
    related: ["small-business-website-pages", "website-maintenance-and-updates", "when-to-redesign-your-website"],
  },
];
