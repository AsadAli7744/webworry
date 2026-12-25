# WebWorry website

The website for WebWorry, a web design business for small businesses and startups.
Built with Next.js, React and TypeScript. Every page is static, so it can be hosted anywhere.

## Run it

```bash
npm install
npm run dev        # work on it at http://localhost:3000
npm run build      # creates the finished website in out/
npm run preview    # serves out/ at http://localhost:3100
npm run typecheck
npm run format
```

## Change the content

| To change                                  | Edit                 |
| ------------------------------------------ | -------------------- |
| WhatsApp number, email, social links, menu | `data/site.ts`       |
| Package names, prices, comparison table    | `data/packages.ts`   |
| Services                                   | `data/services.ts`   |
| Cost guide                                 | `app/guides/`        |
| Search engine business data                | `data/structured.ts` |
| Pages for one type of business             | `data/trades.ts`     |
| Blog articles                              | `data/blogPosts*.ts` |
| Founders                                   | `data/team.ts`       |
| Old addresses and redirects                | `redirects.mjs`      |
| Concept designs                            | `data/work.ts`       |
| Questions and answers                      | `data/faqs.ts`       |
| Image list (update when adding an image)   | `data/images.ts`     |

Section layouts are in `components/`, pages in `app/`, and styles in `app/globals.css`.

## Put it live on Railway

`railway.json` builds the site and starts `server.mjs`. The server is needed for redirects, real
page-not-found answers, the quote form and the admin page, so don't deploy `out/` as a static website.

| Variable             | Needed for                                                                     |
| -------------------- | ------------------------------------------------------------------------------ |
| `DATABASE_URL`       | Saving quote requests. In Railway, use `${{Postgres.DATABASE_URL}}`            |
| `ADMIN_USERNAME`     | Signing in at `/admin/`                                                        |
| `ADMIN_PASSWORD`     | Signing in at `/admin/`. At least 12 characters, and not used anywhere else    |
| `RESEND_API_KEY`     | Emailing quote requests too. Optional once the database is connected           |
| `CONTACT_TO_EMAIL`   | Where emails go. Default: `hello@webworry.com`                                 |
| `CONTACT_FROM_EMAIL` | Sender, for example `WebWorry <noreply@webworry.com>`, once verified in Resend |

Set them on the website's service, not on the database. `Postgres` is the name of the database service.

The main address is `https://www.webworry.com`. `webworry.com` must also reach this server, which then
sends every page to its www address. GoDaddy's forwarding only handles the home page.

Old page addresses are listed in `redirects.mjs`. `npm test` checks them, after `npm run build`.

## After launch

- Add the domain to Google Search Console. To verify with a tag, build with
  `NEXT_PUBLIC_GOOGLE_VERIFICATION` set to the code Google gives you.
- Submit `https://www.webworry.com/sitemap.xml` there and in Bing Webmaster Tools.

## Search

Each page sets its title and description through `pageMetadata`. New services added to
`data/services.ts` get a page, a sitemap entry and structured data automatically.
Update `updated` in `data/guides.ts` when the cost guide's figures are checked again.

## How the quote form works

The form posts to `/api/quote` in `server.mjs`, which saves the answers in the database and emails them
through Resend. Either one is enough. If neither works or is set up, the visitor gets a ready-made message
to send from WhatsApp or email.

## Admin page

`/admin/` lists every saved request, newest first, with buttons to reply and to delete. It isn't linked
anywhere and search engines are told to ignore it. Requests are kept in the table `website_quote_requests`
(PostgreSQL), which is created by itself. Everyone is signed out after 12 hours and at every deploy.

`npm run dev` shows only the public pages: it has no quote form delivery and no admin page. To try those on
your computer, put the variables in a file called `.env` (Git ignores it), using the database's public
address, then run `npm run build` and `npm start` and open http://localhost:3100/admin/. Requests you see and
delete there are the real ones.

## Tracking

The Meta Pixel loads only after a visitor chooses "Allow" (`components/MetaPixel.tsx`). It records page
views, sent quotes (`Lead`) and WhatsApp or email clicks (`Contact`). Update the privacy page if you add
any other tracker.

## Share pictures

`public/og/` has a 1200 by 630 picture for each article and service page, named after its address. A page
without one uses `public/og.jpg`.

## Images

The logo is `public/images/logo.webp` (header, without the tagline) and `logo-full.webp` (footer). Both
have white lettering and need a dark background.

The businesses shown in the concept designs are fictional and are labelled as concepts on the site.
Photographs are from Adobe Stock's free collection.
