import type { BlogPost } from "./blogTypes";

const date = "2026-12-23";

/** Further articles by service. */
export const moreServicePosts: BlogPost[] = [
  {
    slug: "how-much-does-a-small-business-website-cost",
    cover: { kind: "fan", concepts: ["restaurant", "florist", "store"] },
    title: "How much does a small business website cost?",
    seoTitle: "How Much Does a Small Business Website Cost?",
    description:
      "What a small business website costs, what changes the price, which costs sit outside the package and how to compare quotes fairly.",
    keyword: "how much does a small business website cost",
    keywords: [
      "how much does a small business website cost",
      "small business website cost",
      "website design pricing",
      "affordable website design",
    ],
    group: "service",
    service: "small-business-websites",
    published: date,
    updated: date,
    intro:
      "Quotes for the same website can differ by thousands of dollars, which makes the question hard to answer. The price mostly depends on how many pages you need and how much of the work is custom. Here is how to read a quote and what to expect to pay.",
    sections: [
      {
        title: "Price follows the number of pages",
        paragraphs: [
          "The biggest driver of cost is how many pages the website has, because each page is designed, written into the layout and checked on phones and computers.",
          "Our packages show how that works in practice: $100 for 3 to 5 pages, $249 for 10 to 12 pages and $499 for up to 25 pages. Larger projects get a custom quote.",
        ],
      },
      {
        title: "What sits outside the package price",
        paragraphs: [
          "Two costs are normally separate from the design itself: your domain name (your web address) and your hosting (where the website lives online). You pay these directly to the companies that provide them, on top of the package price.",
          "Ask every designer whether domain and hosting are included, and who owns them. You want both registered in your name.",
        ],
      },
      {
        title: "What makes a project cost more",
        paragraphs: [
          "Prices rise when a project needs more than a standard set of pages. The usual reasons are listed below.",
        ],
        list: [
          "More than 25 pages, or a large online store with many products.",
          "Special features, such as a booking system or custom forms.",
          "Content that does not exist yet and has to be planned from scratch.",
          "Changes to an existing website rather than a new build, which are quoted separately.",
        ],
      },
      {
        title: "How to compare quotes fairly",
        paragraphs: [
          "Put the quotes side by side and check the same things in each: the number of pages, whether it works on phones, who owns the domain, what happens when you want a change later and whether the price is agreed before work starts.",
          "A cheap quote with a long list of extras can cost more than a clear one. Ask for the full figure in writing.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the cheapest way to get a professional website?",
        answer:
          "Start with only the pages you need. A 3 to 5 page website covers home, about, services and contact, which is enough for many small businesses, and our Starter package for that is $100.",
      },
      {
        question: "Are domain and hosting included in the price?",
        answer:
          "No. Domain and hosting are separate costs that you pay directly, on top of the package price. We tell you what you need before you buy anything.",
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
    ],
    related: [
      "small-business-website-pages",
      "domain-and-hosting-explained",
      "choosing-a-website-designer-for-us-small-business",
    ],
  },
  {
    slug: "domain-and-hosting-explained",
    cover: { kind: "fan", concepts: ["store", "startup", "furniture"] },
    title: "Domain and hosting explained for small business owners",
    seoTitle: "Domain and Hosting Explained in Plain Words",
    description:
      "What a domain name and web hosting are, why they are separate costs, who should own them and what to check before you buy either.",
    keyword: "domain and hosting for small business",
    keywords: [
      "domain and hosting for small business",
      "what is a domain name",
      "what is web hosting",
      "who owns my domain",
    ],
    group: "service",
    service: "small-business-websites",
    published: date,
    updated: date,
    intro:
      "Every website needs two things besides the design itself: a domain and hosting. They are easy to confuse and easy to get wrong, usually by letting someone else register them. This guide explains both in plain words.",
    sections: [
      {
        title: "A domain is your address",
        paragraphs: [
          "Your domain is the name people type to reach you, such as yourbusiness.com. You rent it from a registrar, normally for a year at a time, and renew it to keep it.",
          "Pick something short, easy to say out loud and easy to spell. If the name you want is taken, try a different ending or add your town.",
        ],
      },
      {
        title: "Hosting is where the website lives",
        paragraphs: [
          "Hosting is the service that stores your website and shows it to visitors. Without it, your domain points nowhere.",
          "Hosting is paid to the hosting company, usually monthly or yearly. The choice affects how quickly your pages load, so it is worth asking what a provider offers before you commit.",
        ],
      },
      {
        title: "Why they are separate from the design price",
        paragraphs: [
          "Designing a website is a one-time job. Domains and hosting are ongoing services provided by other companies, so they are billed separately and renewed on their own schedule.",
          "With WebWorry, domain and hosting are separate costs that you pay directly. We tell you what you need before you buy anything.",
        ],
      },
      {
        title: "Make sure you own both",
        paragraphs: [
          "The account for your domain and hosting should be in your name, with your email address. If a designer registers them in their own name, you can lose control of your web address if you part ways.",
        ],
        list: [
          "Ask whose name the domain is registered in.",
          "Keep the login details somewhere safe.",
          "Turn on renewal reminders so the domain does not lapse.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need to buy a domain before I contact a designer?",
        answer:
          "No. Tell us what you are building and we will explain what you need, so you do not buy the wrong thing.",
      },
      {
        question: "Can I use my business name as my domain?",
        answer:
          "If it is available, yes, and it is usually the best choice. If it is taken, try a different ending or add your location.",
      },
      {
        question: "What happens if I forget to renew my domain?",
        answer:
          "Your website can go offline and the address may be taken by someone else. Turn on auto-renewal or reminders so that it does not happen.",
      },
      {
        question: "Is hosting a one-time or a recurring cost?",
        answer:
          "It is a recurring cost, paid to the hosting company monthly or yearly depending on the plan.",
      },
      {
        question: "Does WebWorry include domain and hosting?",
        answer:
          "No. They are separate costs that you pay directly, on top of the package price.",
      },
    ],
    related: [
      "how-much-does-a-small-business-website-cost",
      "startup-website-checklist",
      "website-maintenance-and-updates",
    ],
  },
  {
    slug: "mobile-friendly-website-checklist",
    cover: { kind: "fan", concepts: ["barber", "restaurant", "law"] },
    title: "Mobile-friendly website checklist: 10 things to check on your phone",
    seoTitle: "Mobile-Friendly Website Checklist for Small Business",
    description:
      "A ten-point checklist to test whether your business website works well on a phone, from tap targets and text size to forms and click-to-call.",
    keyword: "mobile friendly website checklist",
    keywords: [
      "mobile friendly website checklist",
      "mobile friendly website design",
      "responsive website for small business",
      "test website on phone",
    ],
    group: "service",
    service: "seo-friendly-websites",
    published: date,
    updated: date,
    intro:
      "Many of your customers will only ever see your website on a phone. If it is hard to read or hard to use there, they leave. You can test yours in ten minutes with nothing but your own phone.",
    sections: [
      {
        title: "Check what people see first",
        paragraphs: [
          "Open your home page on your phone and do not scroll. Can you tell what the business does, where it is and how to contact it?",
        ],
        list: [
          "The first screen says what you do and where.",
          "Text is readable without pinching or zooming.",
          "Nothing sideways scrolls or is cut off at the edge.",
        ],
      },
      {
        title: "Check that everything is easy to tap",
        paragraphs: [
          "Fingers are bigger than mouse pointers. Buttons and links need space around them so that people tap the right one.",
        ],
        list: [
          "Buttons are large and spaced apart.",
          "The menu opens and closes easily.",
          "Your phone number is a tap-to-call link and your WhatsApp is a tap-to-message link.",
        ],
      },
      {
        title: "Check forms, photos and speed",
        paragraphs: [
          "Forms are where phone visitors most often give up. Keep them short, with only the fields you need, and make sure the keyboard that appears suits the field.",
          "Photos should look sharp but not be so large that the page crawls on a mobile connection. Test on mobile data as well as Wi-Fi.",
        ],
      },
      {
        title: "Why it matters for search too",
        paragraphs: [
          "Search engines look at the mobile version of your website when deciding how to rank it. A website that works well on phones gives you a better chance of being found, though no one can promise a ranking.",
        ],
      },
    ],
    faqs: [
      {
        question: "How do I know if my website is mobile-friendly?",
        answer:
          "Open it on your phone and try the checklist above: readable text, easy taps, a menu that works and a form you can finish.",
      },
      {
        question: "Is a mobile-friendly website the same as a separate mobile site?",
        answer:
          "No. A modern website adjusts to the screen it is on, so one website serves phones and computers.",
      },
      {
        question: "Do all WebWorry websites work on phones?",
        answer:
          "Yes. Every website we build is designed for both phones and computers.",
      },
      {
        question: "Why do my photos load slowly on my phone?",
        answer:
          "They are probably larger than they need to be. Photos should be sized for the screen before they go on the website.",
      },
      {
        question: "Can you fix my existing website for phones?",
        answer:
          "Yes. We take on redesigns, new pages and repairs. Send us the link and we will quote it.",
      },
    ],
    related: [
      "seo-for-a-new-business-website",
      "when-to-redesign-your-website",
      "small-business-website-pages",
    ],
  },
  {
    slug: "what-to-prepare-before-your-website-is-built",
    cover: { kind: "photo", name: "faq", alt: "A florist typing on a laptop at her workbench" },
    title: "What to prepare before your website is built",
    seoTitle: "What to Prepare Before Your Website Is Built",
    description:
      "A short list of what a designer needs from you to build your website quickly: business details, logo, photos, services, prices and contact information.",
    keyword: "what do I need to build a website",
    keywords: [
      "what do I need to build a website",
      "website content checklist",
      "information needed for website design",
      "prepare for website design",
    ],
    group: "service",
    service: "small-business-websites",
    published: date,
    updated: date,
    intro:
      "Most delays on a website project come from waiting for content, not from the design. A little preparation makes the whole thing smoother. Here is what to gather before you start.",
    sections: [
      {
        title: "The basics every project needs",
        paragraphs: [
          "At minimum we need your business name, what you sell or do, and your contact details. Photos and a logo help, but if you are missing something, tell us and we will work out what to do.",
        ],
        list: [
          "Business name and a one-line description of what you do.",
          "Phone number, email, address and opening hours.",
          "Your WhatsApp number, if customers use it.",
          "Your logo, if you have one.",
        ],
      },
      {
        title: "Your services and prices",
        paragraphs: [
          "Write down each service or product in a sentence or two, with a price or starting price if you can share one. This is the content customers read most.",
          "Do not worry about perfect wording. A plain description from you is a better starting point than a blank page.",
        ],
      },
      {
        title: "Photos that show the real business",
        paragraphs: [
          "Real photos of your work, premises or team build more trust than anything generic. Clear phone photos in good light are usually enough.",
          "Only send photos you have the right to use. If you are unsure, leave them out and tell us.",
        ],
      },
      {
        title: "Examples you like and a note on your customers",
        paragraphs: [
          "Send a few websites you like and say what you like about them. Add a line on who your customers are and what they ask you most often. That helps us design the pages around their questions.",
        ],
      },
    ],
    faqs: [
      {
        question: "What do you need from me to start?",
        answer:
          "Your business name, what you sell, your contact details and any photos or logo you have. If you are missing something, tell us and we will work out what to do.",
      },
      {
        question: "I do not have a logo. Can you still build my website?",
        answer:
          "Yes. Tell us and we will discuss what to do. Many businesses start with simple text for their name.",
      },
      {
        question: "Do I have to write all the text myself?",
        answer:
          "Send the facts in plain words and we will help shape them for the pages. You know your business best.",
      },
      {
        question: "Can I add photos and pages later?",
        answer:
          "Yes. A website can grow with the business, and we also take on new pages and updates.",
      },
      {
        question: "How do I send you my files?",
        answer:
          "You can email us or message us on WhatsApp. We will tell you what works best for your files.",
      },
    ],
    related: [
      "small-business-website-pages",
      "how-much-does-a-small-business-website-cost",
      "startup-website-checklist",
    ],
  },
];

/** Further articles by business type. */
export const moreAudiencePosts: BlogPost[] = [
  {
    slug: "website-for-florists-and-gift-shops",
    cover: { kind: "devices", concept: "florist" },
    title: "Website for a florist or gift shop: sell the occasion, not just the bouquet",
    seoTitle: "Florist and Gift Shop Website: What It Needs",
    description:
      "What a florist or gift shop website needs: clear categories, occasion pages, delivery details and a simple way to order, plus mistakes to avoid.",
    keyword: "florist website design",
    keywords: [
      "florist website design",
      "gift shop website",
      "website for flower shop",
      "online flower shop",
    ],
    group: "audience",
    service: "ecommerce-website-design",
    published: date,
    updated: date,
    intro:
      "People rarely shop for flowers or gifts without a reason in mind. They are looking for a birthday, an apology or a wedding. A website that is organized around occasions, and tells them how and when it will arrive, makes the decision easy.",
    sections: [
      {
        title: "Organize by occasion",
        paragraphs: [
          "Group products the way customers think: birthdays, weddings, sympathy, thank you. Add a few price bands such as “under $50” so people can find something that fits their budget quickly.",
        ],
      },
      {
        title: "Show real arrangements",
        paragraphs: [
          "Use clear photos of what you actually make, and say what is included. Where arrangements change with the season, say so and show a recent example so nobody is surprised.",
        ],
      },
      {
        title: "Be clear about delivery",
        paragraphs: [
          "Delivery is the first thing gift buyers worry about. State which areas you deliver to, how to choose a date and what happens if no one is home.",
        ],
        list: [
          "Areas you deliver to and any delivery charge.",
          "How far ahead people should order for a particular date.",
          "How to add a card message.",
        ],
      },
      {
        title: "Make ordering simple on a phone",
        paragraphs: [
          "Most gift orders start on a phone. Keep checkout short and put a WhatsApp or call button on every page for customers who want to ask first, especially for weddings and funerals.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does a florist need an online store?",
        answer:
          "Not always. A catalog with a clear way to order by message or form works for many florists. An online store suits shops that want to take payment on the website.",
      },
      {
        question: "What pages does a florist website need?",
        answer:
          "Home, products by occasion, delivery information, weddings or events if you do them, about and contact.",
      },
      {
        question: "How do I show seasonal flowers?",
        answer:
          "Add a page or section that you update through the year, with photos of current arrangements.",
      },
      {
        question: "Can you build an online store for a small shop?",
        answer:
          "Yes. Our Advanced package covers stores and larger ranges, with up to 25 pages. Larger projects get a custom quote.",
      },
      {
        question: "How much does a florist website cost?",
        answer:
          "Packages start at $100 for 3 to 5 pages. The price is agreed before work starts, and domain and hosting are separate costs.",
      },
    ],
    related: [
      "online-store-for-small-shops",
      "small-business-website-pages",
      "mobile-friendly-website-checklist",
    ],
  },
  {
    slug: "website-for-gyms-and-fitness-studios",
    cover: { kind: "fan", concepts: ["barber", "startup", "clinic"] },
    title: "Website for a gym or fitness studio: turn visitors into first visits",
    seoTitle: "Gym and Fitness Studio Website: What It Needs",
    description:
      "What a gym or fitness studio website needs: class timetable, clear pricing, trainer introductions and a simple way to book a first visit.",
    keyword: "gym website design",
    keywords: [
      "gym website design",
      "fitness studio website",
      "personal trainer website",
      "yoga studio website",
    ],
    group: "audience",
    service: "booking-websites",
    published: date,
    updated: date,
    intro:
      "Someone choosing a gym wants to know three things: what you offer, what it costs and whether they will feel comfortable walking in. A good website answers all three and gives them a low-pressure way to book a first visit.",
    sections: [
      {
        title: "Show the timetable up front",
        paragraphs: [
          "Classes and opening hours are what people check most. Put the timetable where it can be found in one tap and keep it current, because an out-of-date timetable costs you trust.",
        ],
      },
      {
        title: "Be open about prices",
        paragraphs: [
          "Hiding prices makes people suspect the worst. List memberships, class packs and personal training, and say what a first visit or trial involves.",
        ],
      },
      {
        title: "Introduce the people",
        paragraphs: [
          "Newcomers are often nervous. A short introduction to each trainer, with a real photo and what they help people with, makes the first visit feel less daunting.",
        ],
      },
      {
        title: "Make booking a first visit easy",
        paragraphs: [
          "A short form or a WhatsApp button for booking a trial turns interest into visits. Ask only for a name, a way to reply and a preferred time.",
        ],
        list: [
          "A clear “Book a first visit” button on every page.",
          "A form with only the fields you need.",
          "A tap-to-message link for questions.",
        ],
      },
    ],
    faqs: [
      {
        question: "What pages does a gym website need?",
        answer:
          "Home, classes and timetable, memberships and prices, trainers, about and contact with a way to book a trial.",
      },
      {
        question: "Should a fitness studio website have online booking?",
        answer:
          "If you already use a booking system, link to it. If not, a booking request form is a simple start.",
      },
      {
        question: "Can I use the booking system I already have?",
        answer:
          "Yes. We can build the website around the system you already use rather than replacing it.",
      },
      {
        question: "How do I get found by people near me?",
        answer:
          "Put your area and services in plain words on your pages and keep your address and hours clear. No one can promise a search ranking, but clear pages give you a better chance.",
      },
      {
        question: "How much does a gym website cost?",
        answer:
          "Packages start at $100 for 3 to 5 pages. A studio with classes, trainers and prices often fits our $249 Business package for 10 to 12 pages.",
      },
    ],
    related: [
      "online-booking-for-local-businesses",
      "website-for-salons-and-barbers",
      "mobile-friendly-website-checklist",
    ],
  },
  {
    slug: "website-for-photographers-and-creatives",
    cover: { kind: "devices", concept: "furniture" },
    title: "Website for photographers and creatives: let the work do the talking",
    seoTitle: "Photographer and Creative Portfolio Website Guide",
    description:
      "What a photographer or creative portfolio website needs: a focused gallery, a short about page, clear services and an easy way to enquire.",
    keyword: "photographer website design",
    keywords: [
      "photographer website design",
      "portfolio website for creatives",
      "wedding photographer website",
      "freelancer website",
    ],
    group: "audience",
    service: "small-business-websites",
    published: date,
    updated: date,
    intro:
      "A creative website has one job: to make a stranger want to hire you after looking at your work. That means a tight portfolio, a clear idea of what you offer and an easy way to get in touch.",
    sections: [
      {
        title: "Show your best work, not all of it",
        paragraphs: [
          "A gallery of your strongest pieces beats a long archive. Group work by type, such as weddings, portraits or branding, so visitors can jump to what they need.",
        ],
      },
      {
        title: "Keep the gallery fast",
        paragraphs: [
          "Big images make a portfolio beautiful and slow. Photos should be sized for the screen so pages open quickly on a phone without losing sharpness.",
        ],
      },
      {
        title: "Say what you offer and what it costs",
        paragraphs: [
          "Describe your services and how a project works. If you can, give a starting price. It saves time for you and for clients who are not a fit.",
        ],
      },
      {
        title: "Make enquiring effortless",
        paragraphs: [
          "Put a short enquiry form and a message link on every page. Ask for the date, the type of project and how to reach them, and nothing else.",
        ],
        list: [
          "A clear contact link in the header.",
          "A form that asks only what you need to reply.",
          "A short note about how soon you usually respond.",
        ],
      },
    ],
    faqs: [
      {
        question: "How many photos should a portfolio have?",
        answer:
          "Quality matters more than quantity. A focused selection of your best work in each category is enough.",
      },
      {
        question: "Do I need a blog as a creative?",
        answer:
          "Only if you will keep it up. A strong portfolio and a clear contact page do more than an empty blog.",
      },
      {
        question: "Can I add new work later?",
        answer:
          "Yes. A website can grow, and we also take on new pages and updates.",
      },
      {
        question: "Will my images look sharp on a phone?",
        answer:
          "Yes, when they are sized properly for each screen. We design every website for phones and computers.",
      },
      {
        question: "How much does a portfolio website cost?",
        answer:
          "Packages start at $100 for 3 to 5 pages. Domain and hosting are separate costs paid directly by you.",
      },
    ],
    related: [
      "small-business-website-pages",
      "what-to-prepare-before-your-website-is-built",
      "mobile-friendly-website-checklist",
    ],
  },
];
