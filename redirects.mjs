/**
 * Addresses from the previous website, and where each one goes now.
 *
 * A value can list several pages. The first one that exists in the build is
 * used, so a redirect never points at a missing page. An old address with no
 * entry here gets the page-not-found page, which is what search engines want
 * for pages that have no replacement. Do not send them all to the home page.
 */
const cost = "/guides/small-business-website-cost/";
const business = "/services/small-business-websites/";
const booking = "/services/booking-websites/";
const restaurant = "/services/restaurant-website-design/";
const law = "/services/law-firm-website-design/";
const store = "/services/ecommerce-website-design/";
const startup = "/services/startup-website-design/";

export const redirects = {
  "/100-dollar-website/": ["/pricing/"],
  "/website-design-usa/": [business],

  // Theme previews became the concept designs.
  "/designs/": ["/work/"],
  "/designs/savor/": ["/work/"],
  "/designs/luxe-cuts/": ["/work/"],
  "/designs/carewell/": ["/work/"],
  "/designs/shoply/": ["/work/"],
  "/designs/launchpad/": ["/work/"],
  "/designs/brightside/": ["/work/"],
  "/designs/fixit-pro/": ["/work/"],
  "/designs/greenleaf/": ["/work/"],
  "/designs/haven-realty/": ["/work/"],
  "/designs/lens-and-light/": ["/work/"],
  "/designs/pulse-fitness/": ["/work/"],
  "/designs/studio-nine/": ["/work/"],

  "/compare/wix/": ["/compare/"],
  "/compare/squarespace/": ["/compare/"],
  "/compare/wordpress/": ["/compare/"],

  "/services/website-design/": [business],
  "/services/web-development/": [business],
  "/services/landing-page-design/": [startup],
  "/services/ecommerce-development/": [store],
  "/services/seo-services/": ["/services/seo-friendly-websites/"],

  "/websites-for/": ["/services/"],
  "/websites-for/restaurants/": [restaurant],
  "/websites-for/professional-services/": [
    law,
    "/blog/website-for-law-firms-and-accountants/",
    business,
  ],
  "/websites-for/online-stores/": [store],
  "/websites-for/startups/": [startup],
  "/websites-for/salons/": ["/blog/website-for-salons-and-barbers/", booking],
  "/websites-for/clinics/": [
    "/blog/website-for-clinics-and-dental-practices/",
    booking,
  ],
  "/websites-for/gyms-fitness/": [
    "/blog/website-for-gyms-and-fitness-studios/",
    booking,
  ],
  "/websites-for/home-services/": [
    "/blog/website-for-contractors-and-trades/",
    business,
  ],
  "/websites-for/photographers/": [
    "/blog/website-for-photographers-and-creatives/",
    business,
  ],
  "/websites-for/real-estate/": [business],

  // Two articles answered the same question. The guide is the one to keep.
  "/blog/how-much-does-a-small-business-website-cost/": [cost],

  "/blog/how-much-does-a-website-cost/": [cost],
  "/blog/cheap-website-design/": [cost],
  "/blog/wix-vs-hiring-a-web-designer/": ["/compare/"],
  "/blog/dental-website-cost/": [cost],
  "/blog/gym-website-cost/": [cost],
  "/blog/plumber-contractor-website-cost/": [cost],
  "/blog/real-estate-agent-website-cost/": [cost],
  "/blog/restaurant-website-cost/": [restaurant, cost],
  "/blog/salon-website-cost/": [cost],
  "/blog/what-does-a-100-dollar-website-include/": ["/pricing/"],
  "/blog/do-small-businesses-need-a-website/": [
    "/blog/small-business-website-pages/",
    business,
  ],
  "/blog/how-to-choose-a-web-developer/": [
    "/blog/choosing-a-website-designer-for-us-small-business/",
    cost,
  ],
  "/blog/local-seo-checklist-small-business-website/": [
    "/blog/seo-for-a-new-business-website/",
    "/services/seo-friendly-websites/",
  ],
  "/blog/website-launch-checklist/": [
    "/blog/what-to-prepare-before-your-website-is-built/",
    business,
  ],
};
