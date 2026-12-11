import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service | Upcount Online" },
      {
        name: "description",
        content: "The terms that govern your use of the Upcount Online website and its content.",
      },
      { property: "og:title", content: "Terms of Service | Upcount Online" },
      {
        property: "og:description",
        content: "The terms that govern your use of the Upcount Online website and its content.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Service"
      updated="September 4, 2026"
      intro="These Terms of Service govern your access to and use of the Upcount Online website. By using the site, you agree to these terms."
      sections={[
        {
          heading: "Use of the website",
          body: (
            <p>
              You may use this website for lawful, personal and non-commercial purposes. You agree
              not to misuse the site — for example by attempting to disrupt it, accessing it through
              automated scraping at disruptive volumes, or using it to distribute malware or spam.
            </p>
          ),
        },
        {
          heading: "Content and intellectual property",
          body: (
            <p>
              Unless otherwise stated, all articles, guides, graphics and other materials on this
              site are owned by or licensed to Upcount Online and are protected by intellectual
              property laws. You may share links to our content and quote brief excerpts with
              attribution, but you may not republish full articles or use them commercially without
              our written permission. See our Copyright Policy for details.
            </p>
          ),
        },
        {
          heading: "No professional advice",
          body: (
            <p>
              Our content is provided for general information only. It does not constitute
              accounting, legal, tax or other professional advice, and it should not be relied on as
              a substitute for advice from a qualified professional who knows your situation.
            </p>
          ),
        },
        {
          heading: "Third-party links and services",
          body: (
            <p>
              The site may link to third-party websites and services, including our separate
              application at app.upcount.online. We are not responsible for the content, policies or
              practices of third parties, and your use of their services is governed by their own
              terms.
            </p>
          ),
        },
        {
          heading: "Disclaimers and limitation of liability",
          body: (
            <>
              <p>
                The website and its content are provided &ldquo;as is&rdquo; and &ldquo;as
                available&rdquo;, without warranties of any kind, express or implied.
              </p>
              <p>
                To the maximum extent permitted by law, Upcount Online will not be liable for any
                indirect, incidental, consequential or punitive damages, or for any loss of profits,
                data or goodwill, arising out of or related to your use of the site.
              </p>
            </>
          ),
        },
        {
          heading: "Changes to these terms",
          body: (
            <p>
              We may update these terms from time to time. Continued use of the site after changes
              take effect constitutes acceptance of the updated terms.
            </p>
          ),
        },
        {
          heading: "Contact",
          body: (
            <p>
              Questions about these terms can be sent to{" "}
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
      ]}
    />
  );
}
