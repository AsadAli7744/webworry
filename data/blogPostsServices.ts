import type { BlogPost } from "./blogTypes";

const date = "2026-12-23";

/** One article for each service we sell. */
export const servicePosts: BlogPost[] = [
  {
    slug: "small-business-website-pages",
    cover: { kind: "photo", name: "about", alt: "Two people looking at a laptop together at a desk" },
    title: "What pages does a small business website need?",
    seoTitle: "Small Business Website: The Pages You Need",
    description:
      "A plain guide to the pages a small business website needs, what goes on each one and what to leave out, so customers can find you and get in touch.",
    keyword: "small business website design",
    keywords: [
      "small business website design",
      "small business website pages",
      "what to put on a business website",
      "website for local business",
    ],
    group: "service",
    service: "small-business-websites",
    published: date,
    updated: "2026-12-25",
    intro:
      "Most people look a business up before they call or visit. A small business website only has to answer their questions quickly and make contacting you easy. Here are the pages that do most of that work, and how to decide what else you need.",
    sections: [
      {
        title: "Start with four core pages",
        paragraphs: [
          "Nearly every small business needs the same four pages. Together they answer who you are, what you do and how to reach you.",
        ],
        list: [
          "Home: say what you do and where, in one or two sentences, and show the main way to contact you.",
          "Services (or products): list what you offer in plain words, with prices or a starting price if you can.",
          "About: a short page about who is behind the business. Real people build trust faster than slogans.",
          "Contact: phone, email, address, opening hours and a simple form.",
        ],
      },
      {
        title: "Give each main service its own page",
        paragraphs: [
          "Someone searching for “emergency plumber” or “wedding florist” wants a page about exactly that. One page per main service gives visitors a direct answer and gives search engines a specific page to show.",
          "Keep each page focused on one service: what it is, who it suits, how it works and what to do next.",
        ],
      },
      {
        title: "Add pages only when they answer a real question",
        paragraphs: [
          "Extra pages are useful when customers keep asking the same thing. Good candidates are a prices page, a gallery of your work, a frequently asked questions page and a page for each area you cover.",
          "Pages nobody needs make the site harder to use and slower to maintain. When in doubt, leave it out and add it later.",
        ],
      },
      {
        title: "Make contacting you take one tap",
        paragraphs: [
          "On a phone, your number and WhatsApp link should be one tap away from every page. A short form that asks only for a name, a way to reply and a message gets more answers than a long one.",
        ],
      },
      {
        title: "How many pages is enough?",
        paragraphs: [
          "Most new business websites fit in 3 to 5 pages, which is our Basic package at $100. A business with several services, a gallery or a team usually needs 10 to 12 pages, which is our Standard package at $249. Domain and hosting are separate costs paid directly by you.",
        ],
      },
    ],
    next: "Would you rather have someone plan and build them? See our [small business websites](/services/small-business-websites), or our [accountant website design](/services/accountant-website-design) if you run a practice.",
    faqs: [
      {
        question: "How many pages should a small business website have?",
        answer:
          "Start with the pages customers need: home, services, about and contact. Many small businesses are well served by 3 to 5 pages. Add more when you have a real reason, such as separate pages for each main service.",
      },
      {
        question: "Do I need a blog on my business website?",
        answer:
          "No. A blog helps if you will publish useful articles regularly. If you won’t, a few strong service pages do more for you than an empty blog.",
      },
      {
        question: "What should be on a small business home page?",
        answer:
          "What you do, where you work, a clear way to contact you and a few reasons to choose you. Customers should understand your business without scrolling.",
      },
      {
        question: "Should I put my prices on my website?",
        answer:
          "If you can, yes. Even a “from” price saves you calls from people who can’t afford you and encourages the ones who can. If prices vary a lot, explain what changes them.",
      },
      {
        question: "Can I start small and add pages later?",
        answer:
          "Yes. A website can grow with the business. Start with the essentials and add pages as customers ask for them.",
      },
    ],
    related: ["seo-for-a-new-business-website", "website-for-contractors-and-trades", "website-for-law-firms-and-accountants"],
  },
  {
    slug: "online-store-for-small-shops",
    cover: { kind: "devices", concept: "store" },
    title: "How to set up an online store that sells: a checklist for small shops",
    seoTitle: "Online Store for a Small Shop: Setup Checklist",
    description:
      "What a small shop needs before selling online: product pages, categories, checkout, delivery and returns, plus the mistakes that cost sales.",
    keyword: "ecommerce website design for small business",
    keywords: [
      "ecommerce website design for small business",
      "online store for small shop",
      "how to start an online store",
      "ecommerce product pages",
    ],
    group: "service",
    service: "ecommerce-website-design",
    published: date,
    updated: "2026-12-25",
    intro:
      "Selling online is mostly about removing doubts. Shoppers can’t touch the product, so your pages have to answer every question they would ask in the shop. This checklist covers what a small online store needs before it opens.",
    sections: [
      {
        title: "Organize products so people can browse",
        paragraphs: [
          "Group products into a few clear categories that match how customers think, such as “Rings”, “Necklaces” and “Gifts under $50”. Aim for few levels. If a shopper needs more than three taps to reach a product, simplify the structure.",
        ],
      },
      {
        title: "Write product pages that settle doubts",
        paragraphs: [
          "A good product page answers the questions a shopper would ask in person.",
        ],
        list: [
          "Several clear photos, including one that shows size or scale.",
          "A price, and what it includes.",
          "Size, material, colors and care instructions.",
          "Delivery cost and time, shown before checkout.",
          "A plain returns policy.",
        ],
      },
      {
        title: "Keep checkout short",
        paragraphs: [
          "Every extra field and forced account sign-up loses buyers. Ask only for what you need to deliver the order, offer guest checkout and show the total, including delivery, as early as you can.",
        ],
      },
      {
        title: "Plan delivery, returns and payments before you launch",
        paragraphs: [
          "Decide where you ship, what it costs and how long it takes. Write your returns policy in plain words. Your payment provider charges its own fees, so check them when you work out your prices.",
        ],
      },
      {
        title: "Start with the range you can manage",
        paragraphs: [
          "A small shop doesn’t need hundreds of products on day one. Launch with the best sellers, photograph them well and add more as orders come in. Smaller stores fit our Premium package at $499 for up to 25 pages. A bigger range or special features get a custom quote.",
        ],
      },
    ],
    next: "If you want the store built for you, see what goes into our [ecommerce website design](/services/ecommerce-website-design).",
    faqs: [
      {
        question: "How much does it cost to build an online store?",
        answer:
          "It depends on the size of the range and the features you need. Smaller stores fit our Premium package at $499 for up to 25 pages, and larger ones get a custom quote. Payment providers also charge their own fees.",
      },
      {
        question: "What should an ecommerce product page include?",
        answer:
          "Clear photos, a price, size and material details, delivery information and a returns policy. Anything a shopper would ask in a shop should be answered on the page.",
      },
      {
        question: "Do I need a payment provider for an online store?",
        answer:
          "Yes. A payment provider handles card payments securely. Each one charges its own fees, so compare them before you choose.",
      },
      {
        question: "How many products should I launch with?",
        answer:
          "Start with the products you sell most and can photograph well. You can add more once the store is running and you know what customers want.",
      },
      {
        question: "Can I sell in person and online?",
        answer:
          "Yes. Many small shops do both. Tell us how you handle stock and orders today, and we’ll plan the store around it.",
      },
    ],
    related: ["website-for-restaurants-and-cafes", "seo-for-a-new-business-website", "small-business-website-pages"],
  },
  {
    slug: "startup-website-checklist",
    cover: { kind: "devices", concept: "startup" },
    title: "Startup website checklist: what to build before you launch",
    seoTitle: "Startup Website Checklist for a First Launch",
    description:
      "The pages and messages a startup website needs on launch day: a clear one-line pitch, a single call to action, sign-ups and proof, without overbuilding.",
    keyword: "startup website design",
    keywords: [
      "startup website design",
      "startup website checklist",
      "landing page for startup",
      "launch website for new product",
    ],
    group: "service",
    service: "startup-website-design",
    published: date,
    updated: "2026-12-25",
    intro:
      "A startup’s first website has one job: help the right person understand the idea in seconds and take the next step. You don’t need a huge site to launch. You need a sharp one.",
    sections: [
      {
        title: "Say what you do in one sentence",
        paragraphs: [
          "Visitors decide in seconds whether to keep reading. Put one plain sentence at the top that says what the product is, who it is for and what it does for them. If a stranger can’t repeat it back, rewrite it.",
        ],
      },
      {
        title: "Choose one main action",
        paragraphs: [
          "Decide what you want most visitors to do: join a waitlist, book a demo, start a trial or ask for a quote. Make that the main button and repeat it down the page. Several competing buttons weaken all of them.",
        ],
      },
      {
        title: "Show how it works and why to trust you",
        paragraphs: [
          "Explain the product in three or four steps or benefits. Then add whatever proof you honestly have: a real demo, screenshots, the founders’ names and backgrounds, or early users who have agreed to be quoted. Don’t invent reviews or numbers. A small amount of honest proof beats a lot of vague claims.",
        ],
      },
      {
        title: "Build only the pages you need today",
        paragraphs: [
          "Launch with a home page, a short about page, a contact page and the basics, such as privacy. Add pricing, a blog or a help center when customers ask for them.",
        ],
      },
      {
        title: "Get ready for investors and first users",
        paragraphs: [
          "Investors and early users will look you up. Make sure your site loads quickly on a phone, your contact details are easy to find and your messaging is consistent with your pitch. Most first launches fit our Basic package at $100 for 3 to 5 pages, and you can move up as the product grows.",
        ],
      },
    ],
    next: "If you’d like help with the first version, see our [startup website design](/services/startup-website-design).",
    faqs: [
      {
        question: "What pages does a startup website need at launch?",
        answer:
          "A home page that explains the idea, a short about page, a contact page and legal basics. Add pricing, a blog or documentation later, when real users need them.",
      },
      {
        question: "How do I collect sign-ups on my startup website?",
        answer:
          "Put one simple form or button where visitors decide, ask only for an email address and say what happens next. Fewer fields get more sign-ups.",
      },
      {
        question: "Should a startup use a landing page or a full website?",
        answer:
          "A single focused page is often enough before launch. Once you have several products, audiences or a lot to explain, a few extra pages help.",
      },
      {
        question: "How much does a startup website cost?",
        answer:
          "Most first launches fit our Basic package at $100 for 3 to 5 pages. Larger or more custom sites are quoted after we understand what you need.",
      },
      {
        question: "Can I change the website after launch?",
        answer:
          "Yes. Early on you will learn what customers care about, and the site should change with it. We quote changes per job, so you don’t need a monthly plan.",
      },
    ],
    related: ["seo-for-a-new-business-website", "when-to-redesign-your-website", "small-business-website-pages"],
  },
  {
    slug: "online-booking-for-local-businesses",
    cover: { kind: "photo", name: "planning", alt: "Hands on a laptop beside printed plans" },
    title: "Online booking for local businesses: a form or a booking system?",
    seoTitle: "Online Booking Form or System? How to Choose",
    description:
      "Should your salon, clinic, restaurant or gym use a booking form or a full booking system? How each works, what they cost and how to choose.",
    keyword: "booking website for small business",
    keywords: [
      "booking website for small business",
      "online booking for local business",
      "appointment request form",
      "restaurant table booking website",
    ],
    group: "service",
    service: "booking-websites",
    published: date,
    updated: "2026-12-25",
    intro:
      "Customers like to book when it suits them, not only when you can answer the phone. There are two ways to do it on your website, and the right one depends on how your business runs.",
    sections: [
      {
        title: "Option one: a request form",
        paragraphs: [
          "A request form collects the details, such as name, contact, service and preferred time, and sends them to you. You confirm by phone, WhatsApp or email. It is simple, has no monthly fee and suits businesses that want to check each booking.",
        ],
      },
      {
        title: "Option two: a live booking system",
        paragraphs: [
          "A booking system shows your available times and lets the customer pick one. It can send reminders and stop double bookings. It suits businesses with a busy calendar and set appointment lengths. Outside booking services may charge their own subscription.",
        ],
      },
      {
        title: "How to choose",
        paragraphs: ["Ask yourself these questions."],
        list: [
          "Do you take more than a few bookings a day?",
          "Is each appointment the same length?",
          "Do you already use a booking tool you like?",
          "Do you want to approve each request first?",
        ],
      },
      {
        title: "Ask only for what you need",
        paragraphs: [
          "Every extra field loses some customers. Ask for name, a way to reply, what they want and when. For health businesses, keep a basic form free of medical details and collect those when you speak.",
        ],
      },
      {
        title: "Put the booking button everywhere",
        paragraphs: [
          "Place the booking button at the top of every page and again at the end of your service pages. On a phone, it should be one tap away. Booking and quote forms are part of our Standard package at $249 for 10 to 12 pages.",
        ],
      },
    ],
    next: "See how we set up [booking websites](/services/booking-websites) for restaurants, salons, clinics and gyms.",
    faqs: [
      {
        question: "Can I use my existing booking software?",
        answer:
          "Often yes. Many booking tools can be linked from or placed on your website. Tell us which one you use, and we’ll plan around it.",
      },
      {
        question: "What is the difference between a booking form and a booking system?",
        answer:
          "A form sends you a request that you confirm yourself. A system shows live availability and books the time automatically.",
      },
      {
        question: "Will customers get a confirmation?",
        answer:
          "That depends on the setup. Forms usually send you the request and you reply. Booking systems can send automatic confirmations and reminders.",
      },
      {
        question: "Does online booking work for restaurants?",
        answer:
          "Yes. A table request form or a booking tool linked from the site both work. Put the booking button next to the menu, since that’s when people decide.",
      },
      {
        question: "How much does a booking website cost?",
        answer:
          "Booking and quote forms are part of our Standard package at $249. Outside booking services may charge their own subscription.",
      },
    ],
    related: ["website-for-salons-and-barbers", "website-for-clinics-and-dental-practices", "website-for-restaurants-and-cafes"],
  },
  {
    slug: "restaurant-menu-page-guide",
    cover: { kind: "devices", concept: "restaurant" },
    title: "Restaurant menu on your website: why a real page beats a PDF",
    seoTitle: "Restaurant Menu Page: Why It Beats a PDF",
    description:
      "How to put a menu on your website so it loads fast on phones, gets found on Google and turns browsers into diners. Why a menu page beats a PDF.",
    keyword: "restaurant website menu",
    keywords: [
      "restaurant website menu",
      "menu page for website",
      "cafe website design",
      "food truck website menu",
    ],
    group: "service",
    service: "menu-and-catalog-websites",
    published: date,
    updated: "2026-12-25",
    intro:
      "The menu is the most visited page on most food business websites. If it is a heavy PDF that is hard to read on a phone, you are losing diners before they ever sit down.",
    sections: [
      {
        title: "Why PDFs let you down",
        paragraphs: [
          "A PDF menu has to be downloaded, zoomed and scrolled sideways on a phone. It is hard for search engines to read, difficult to update and invisible to people who use screen readers. A menu written as a normal page has none of these problems.",
        ],
      },
      {
        title: "Write the menu as text",
        paragraphs: [
          "Dish names, short descriptions and prices as real text load fast, can be found by Google and are easy to update. Group dishes under clear headings and keep descriptions short.",
        ],
      },
      {
        title: "Show what people need to decide",
        paragraphs: ["Make the answers to these questions easy to find."],
        list: [
          "Prices, and any extra charges.",
          "Vegetarian, vegan and gluten-free options.",
          "Allergen information, or how to ask for it.",
          "Opening hours, address and a map.",
          "How to book a table or order.",
        ],
      },
      {
        title: "Keep it current",
        paragraphs: [
          "An out-of-date menu or wrong price causes arguments at the table. Make the menu a page you can change quickly. A single menu page can fit our Basic package at $100. Several menus, a gallery or a larger catalog suit the Standard package at $249.",
        ],
      },
      {
        title: "Use it for more than restaurants",
        paragraphs: [
          "The same approach works for bakeries, food trucks, grocers and any business with a price list or catalog. Present the products as a page, not a file.",
        ],
      },
    ],
    next: "We build [online menus and catalogs](/services/menu-and-catalog-websites) on their own, or as part of a full [restaurant website design](/services/restaurant-website-design).",
    faqs: [
      {
        question: "Should I put my menu on my website as a PDF?",
        answer:
          "It’s better to publish it as a normal web page. Pages load faster on phones, are easier to read and can be found by search engines. You can still offer a PDF for printing.",
      },
      {
        question: "Should I show prices on my online menu?",
        answer:
          "Yes. Diners compare options before choosing where to eat, and visible prices save them a phone call.",
      },
      {
        question: "How do I add allergen information?",
        answer:
          "List the main allergens beside each dish, or state clearly how guests can ask. Keep the information accurate and up to date.",
      },
      {
        question: "How often should I update my menu page?",
        answer:
          "Whenever dishes or prices change. Make the page easy to edit, so the website never disagrees with the menu on the table.",
      },
      {
        question: "Can a food truck use a website menu?",
        answer:
          "Yes. A simple page with the menu, today’s location and a phone number works well, especially when customers find you on their phones.",
      },
    ],
    related: ["website-for-restaurants-and-cafes", "online-booking-for-local-businesses", "seo-for-a-new-business-website"],
  },
  {
    slug: "seo-for-a-new-business-website",
    cover: { kind: "photo", name: "hero-founder", alt: "A founder working at a shared table with a laptop" },
    title: "SEO for a new small business website: a setup checklist",
    seoTitle: "SEO for a New Small Business Website: Checklist",
    description:
      "A practical SEO setup checklist for a new small business website: page titles, descriptions, headings, speed, local details and a sitemap. No jargon.",
    keyword: "small business website SEO",
    keywords: [
      "small business website SEO",
      "SEO setup checklist",
      "SEO friendly website",
      "local SEO for small business",
    ],
    group: "service",
    service: "seo-friendly-websites",
    published: date,
    updated: "2026-12-25",
    intro:
      "Search engine optimization, or SEO, is how a website makes itself easy for Google and customers to understand. Most of the basics are decisions made while building the site. This checklist covers them in plain words. No one can promise a ranking, but a well-built site gives you a fair chance.",
    sections: [
      {
        title: "Give every page its own title and description",
        paragraphs: [
          "The page title and description are what people see in search results. Write a different one for every page. Say what the page is about in plain words and include the service and the place you work, for example “Wedding florist in Austin”.",
        ],
      },
      {
        title: "Use headings the way a book does",
        paragraphs: [
          "Each page needs one main heading that says what it is about. Use smaller headings for each section beneath it. Clear headings help visitors skim and help search engines understand the page.",
        ],
      },
      {
        title: "Make it fast and easy on a phone",
        paragraphs: [
          "Most visitors arrive on a phone. Pages should load quickly, text should be readable without zooming and buttons easy to tap. Compress photos and don’t load things nobody needs.",
        ],
      },
      {
        title: "Say where you are and what you do",
        paragraphs: [
          "For local businesses, put your business name, address, phone number and opening hours on the site and keep them the same everywhere online. Keep your Google Business Profile up to date and link it to your website.",
        ],
      },
      {
        title: "Help search engines find your pages",
        paragraphs: [
          "A sitemap lists your pages. A robots file tells crawlers what they may visit. Once the site is live, submit the sitemap in Google Search Console. With us, page titles come with every package, on-page SEO with Standard and advanced SEO with Premium. Ongoing SEO work, such as writing new articles each month, is quoted separately.",
        ],
      },
    ],
    next: "If you’d rather not do this yourself, see our [SEO-friendly website design](/services/seo-friendly-websites).",
    faqs: [
      {
        question: "How long does SEO take to work?",
        answer:
          "It varies. New websites usually take weeks or months to appear well, and no one can guarantee a position. Good setup and useful content give you the best chance.",
      },
      {
        question: "What is a sitemap and do I need one?",
        answer:
          "A sitemap is a list of your pages for search engines. Yes, you should have one, and you should submit it in Google Search Console.",
      },
      {
        question: "Do I need Google Search Console?",
        answer:
          "It’s free and shows how Google sees your site, including search terms and problems. We recommend every business sets it up.",
      },
      {
        question: "What keywords should a small business use?",
        answer:
          "Use the words customers actually search: what you do plus where you do it. Write them naturally in titles, headings and text. Don’t repeat them unnaturally.",
      },
      {
        question: "Is basic SEO included in your packages?",
        answer:
          "Yes. Every package is mobile friendly and includes page titles. On-page SEO, such as descriptions and headings, comes with the Standard package at $249, and advanced SEO with Premium at $499. Ongoing SEO work is quoted separately.",
      },
    ],
    related: ["small-business-website-pages", "website-maintenance-and-updates", "when-to-redesign-your-website"],
  },
  {
    slug: "when-to-redesign-your-website",
    cover: { kind: "fan", concepts: ["law", "clinic", "furniture"] },
    title: "Website redesign: 8 signs your small business site needs one",
    seoTitle: "Website Redesign: 8 Signs You Need One",
    description:
      "Eight signs it is time to redesign your small business website, how to tell a redesign from a repair, and what to prepare before you start.",
    keyword: "website redesign for small business",
    keywords: [
      "website redesign for small business",
      "when to redesign a website",
      "outdated website signs",
      "website refresh",
    ],
    group: "service",
    service: "website-redesign",
    published: date,
    updated: "2026-12-25",
    intro:
      "Websites age quietly. The business changes, phones change and expectations change, while the site stays the same. These are the signs it may be time for a redesign, and how to be sure before you spend money.",
    sections: [
      {
        title: "Eight signs it’s time",
        paragraphs: ["If several of these sound familiar, a redesign is worth a look."],
        list: [
          "It looks awkward or broken on a phone.",
          "It loads slowly.",
          "Customers phone to ask things the site should answer.",
          "It doesn’t say what you do now.",
          "You can’t update it without help.",
          "It looks older than your competitors’.",
          "Contact details or prices are out of date.",
          "Few visitors get in touch.",
        ],
      },
      {
        title: "Redesign or repair?",
        paragraphs: [
          "If the structure is sound and a few things are wrong, a repair or an update is cheaper. If the problems are in the layout, the speed or the way the pages are organized, a redesign gets better results. We’ll tell you which one you need after seeing your site.",
        ],
      },
      {
        title: "Decide what must stay",
        paragraphs: [
          "Before you start, list what works: pages that get traffic, text you like and the address you’ve built up. A careful redesign keeps those and moves them properly, so you don’t lose what you already have in search results.",
        ],
      },
      {
        title: "Prepare before you start",
        paragraphs: [
          "Gather your current text and photos, a list of what you dislike and examples of sites you like. Write down what you want visitors to do. This saves time and keeps the quote accurate.",
        ],
      },
      {
        title: "What a redesign costs",
        paragraphs: [
          "We quote redesigns after seeing your website, because size and condition vary so much. Our packages, from $100 to $499, are a good guide for a full rebuild.",
        ],
      },
    ],
    next: "If you’ve decided it’s time, see how our [website redesign services](/services/website-redesign) work.",
    faqs: [
      {
        question: "How often should a small business redesign its website?",
        answer:
          "There is no fixed schedule. Redesign when the site no longer works well for customers or no longer reflects the business, not because of its age alone.",
      },
      {
        question: "Will a redesign hurt my Google rankings?",
        answer:
          "It can if pages are removed or addresses change carelessly. A careful redesign keeps useful pages and plans for redirects, so you keep what you’ve earned.",
      },
      {
        question: "Can you redesign my site without losing my content?",
        answer:
          "Yes. We start from what you have and reuse text and images that still work, then improve the structure and design.",
      },
      {
        question: "What is the difference between a redesign and a refresh?",
        answer:
          "A refresh updates the look and some content. A redesign also rethinks the structure and pages. We’ll recommend one after reviewing your site.",
      },
      {
        question: "How long does a redesign take?",
        answer:
          "It depends on the number of pages and how much needs to change. We’ll agree the timing with you before work starts.",
      },
    ],
    related: ["website-maintenance-and-updates", "seo-for-a-new-business-website", "small-business-website-pages"],
  },
  {
    slug: "website-maintenance-and-updates",
    cover: { kind: "photo", name: "maker", alt: "A furniture maker using a laptop at her workbench" },
    title: "Website updates and repairs: what to fix, change or rebuild",
    seoTitle: "Website Updates and Repairs: Fix or Rebuild?",
    description:
      "What small business website maintenance really involves, which problems are quick fixes, what needs an update and when rebuilding is the better choice.",
    keyword: "website maintenance for small business",
    keywords: [
      "website maintenance for small business",
      "website repairs",
      "website updates",
      "fix my website",
    ],
    group: "service",
    service: "website-repairs-and-updates",
    published: date,
    updated: "2026-12-25",
    intro:
      "Most websites don’t need to be rebuilt. They need a fix, a new page or an update. Knowing which is which saves money and avoids starting over for no reason.",
    sections: [
      {
        title: "Quick fixes",
        paragraphs: ["These are usually small, inexpensive jobs."],
        list: [
          "Broken links or buttons.",
          "A contact form that doesn’t send.",
          "Wrong opening hours, prices or phone number.",
          "Photos that load slowly or look stretched.",
          "Text that is out of date.",
        ],
      },
      {
        title: "Updates",
        paragraphs: [
          "Updates keep the site matching the business: new services, new photos, a seasonal offer or an extra page. Plan these when something changes in the business, and put a regular reminder in your calendar to check everything.",
        ],
      },
      {
        title: "Signs you need more than a repair",
        paragraphs: [
          "If the site is slow on every page, hard to use on a phone or impossible to change without breaking it, patches will cost more over time than a fresh build. In that case, see our guide to when a website needs a redesign.",
        ],
      },
      {
        title: "Keep your own details safe",
        paragraphs: [
          "Know who owns your domain and hosting accounts, and keep the log-in details somewhere safe. Check that your domain renewal date is in your calendar. Domain and hosting are paid by you directly.",
        ],
      },
      {
        title: "How we price changes",
        paragraphs: [
          "Each change is quoted on its own, so you don’t need a monthly plan to get one thing fixed. Tell us what is wrong and we’ll say what it will cost before we start.",
        ],
      },
    ],
    next: "We take on [website repairs and updates](/services/website-repairs-and-updates) one job at a time, and quote each one first.",
    faqs: [
      {
        question: "How much does it cost to update a website?",
        answer:
          "It depends on the change. We quote each job separately, so you only pay for what you need.",
      },
      {
        question: "Do I need a monthly website maintenance plan?",
        answer:
          "Not necessarily. Many small sites only need occasional changes. We quote each change on its own rather than selling a monthly plan.",
      },
      {
        question: "My contact form stopped working. What should I do?",
        answer:
          "Tell us as soon as you notice. A broken form means lost requests, so it’s one of the first things to fix.",
      },
      {
        question: "Can you work on a website someone else built?",
        answer:
          "Often yes. Send us the link and what you want changed, and we’ll tell you what is possible and what it costs.",
      },
      {
        question: "How do I know if my website is secure?",
        answer:
          "Check that the address starts with https and shows a padlock, and that your hosting and domain accounts use strong, private passwords. Ask us if you’re unsure.",
      },
    ],
    related: ["when-to-redesign-your-website", "seo-for-a-new-business-website", "small-business-website-pages"],
  },
];
