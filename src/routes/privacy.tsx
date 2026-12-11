import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Upcount Online" },
      {
        name: "description",
        content:
          "How Upcount Online collects, uses and protects your personal information when you visit our site or contact us.",
      },
      { property: "og:title", content: "Privacy Policy | Upcount Online" },
      {
        property: "og:description",
        content:
          "How Upcount Online collects, uses and protects your personal information when you visit our site or contact us.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      updated="September 4, 2026"
      intro="This Privacy Policy explains what information Upcount Online collects when you use our website, why we collect it, and the choices you have about it."
      sections={[
        {
          heading: "Information we collect",
          body: (
            <>
              <p>
                <strong className="font-medium text-foreground">Information you give us.</strong>{" "}
                When you fill in a form on our site — for example to download a guide or contact us
                — we collect the details you provide, such as your name, email address, phone
                number, company and role.
              </p>
              <p>
                <strong className="font-medium text-foreground">
                  Information collected automatically.
                </strong>{" "}
                Like most websites, we may collect technical information such as your IP address,
                browser type, device information and the pages you visit. If you accept analytics
                cookies, this may include aggregated usage statistics.
              </p>
            </>
          ),
        },
        {
          heading: "How we use your information",
          body: (
            <>
              <p>We use the information we collect to:</p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Deliver the content, guides or replies you request;</li>
                <li>Operate, maintain and secure the website;</li>
                <li>Understand how the site is used so we can improve it (with your consent);</li>
                <li>Send you updates you have explicitly asked for.</li>
              </ul>
            </>
          ),
        },
        {
          heading: "Cookies",
          body: (
            <p>
              We use strictly necessary cookies to run the site and optional analytics and marketing
              cookies only with your consent. You can change your choices at any time using the
              &ldquo;Cookie Settings&rdquo; button in the footer of every page.
            </p>
          ),
        },
        {
          heading: "Sharing your information",
          body: (
            <p>
              We do not sell your personal information. We may share it with trusted service
              providers who help us operate the website (for example hosting and email delivery),
              only to the extent needed and under appropriate safeguards, or where required by law.
            </p>
          ),
        },
        {
          heading: "Data retention and security",
          body: (
            <p>
              We keep personal information only for as long as needed for the purposes described
              above, and we apply reasonable technical and organizational measures to protect it. No
              method of transmission over the internet is completely secure, so we cannot guarantee
              absolute security.
            </p>
          ),
        },
        {
          heading: "Your rights",
          body: (
            <p>
              Depending on where you live, you may have the right to access, correct, export or
              delete the personal information we hold about you, and to object to or restrict
              certain processing. To exercise any of these rights, contact us at{" "}
              <a
                href="mailto:hello@upcount.online"
                className="underline underline-offset-2 hover:text-foreground"
              >
                hello@upcount.online
              </a>
              .
            </p>
          ),
        },
        {
          heading: "Changes to this policy",
          body: (
            <p>
              We may update this Privacy Policy from time to time. The &ldquo;last updated&rdquo;
              date at the top of this page shows when it was last revised.
            </p>
          ),
        },
      ]}
    />
  );
}
