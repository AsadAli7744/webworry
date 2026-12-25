import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CookieChoiceButton } from "@/components/MetaPixel";
import { pageMetadata } from "@/data/metadata";
import { site } from "@/data/site";

export const metadata: Metadata = pageMetadata(
  "/privacy",
  "Privacy",
  "What happens to the details you share with WebWorry through this website.",
);

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/privacy", label: "Privacy" }]}
        title="Privacy"
        intro="What this website does, and doesn’t do, with your information."
      />
      <div className="w">
        <div className="text">
          <h2>The quote form</h2>
          <p>
            When you press send, your answers and the time you sent them are
            saved in our database, which is hosted by Railway. Only we can see
            them. They may also be emailed to us through Resend, the service
            that delivers our website’s email. If neither works, your answers
            are turned into a message on your own device, and nothing reaches us
            until you send it from WhatsApp or your email.
          </p>
          <h2>Messages you send us</h2>
          <p>
            We use what you send to reply, prepare a quote and carry out work
            you ask for. WhatsApp and your email provider handle those messages
            under their own privacy terms.
          </p>
          <h2>Cookies and tracking</h2>
          <p>
            We use the Meta Pixel to see which of our ads on Facebook and
            Instagram bring people here. It loads only if you choose “Allow”. It
            then sets cookies and tells Meta which pages you open, whether you
            send the quote form and whether you use our WhatsApp or email links.
            We don’t pass on what you write in the form. Meta uses the data
            under its own{" "}
            <a
              href="https://www.facebook.com/privacy/policy/"
              target="_blank"
              rel="noopener noreferrer"
            >
              privacy policy
            </a>
            .
          </p>
          <p>
            Your choice is saved in your browser, and you can change it here at
            any time.
          </p>
          <p>
            <CookieChoiceButton />
          </p>
          <p>
            The company that hosts this website may keep standard technical
            logs, such as IP addresses, to run the service and keep it secure.
          </p>
          <h2>Links to other websites</h2>
          <p>
            Our links to WhatsApp, LinkedIn, Facebook and Instagram take you to
            services with their own privacy policies.
          </p>
          <h2>Your choices</h2>
          <p>
            To see, correct or delete information you’ve sent us, write to{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>. We can delete a
            saved request at any time.
          </p>
        </div>
      </div>
    </>
  );
}
