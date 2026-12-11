import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";

export const Route = createFileRoute("/copyright")({
  head: () => ({
    meta: [
      { title: "Copyright Policy | Upcount Online" },
      {
        name: "description",
        content:
          "How Upcount Online protects its content and how to report alleged copyright infringement.",
      },
      { property: "og:title", content: "Copyright Policy | Upcount Online" },
      {
        property: "og:description",
        content:
          "How Upcount Online protects its content and how to report alleged copyright infringement.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/copyright" }],
  }),
  component: CopyrightPage,
});

function CopyrightPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Copyright Policy"
      updated="September 4, 2026"
      intro="This policy explains how copyright applies to content on Upcount Online, what you may do with it, and how to report alleged infringement."
      sections={[
        {
          heading: "Ownership of content",
          body: (
            <p>
              Unless otherwise indicated, all text, graphics, logos and other materials published on
              this website are the property of Upcount Online or its content suppliers and are
              protected by applicable copyright and other intellectual property laws.
            </p>
          ),
        },
        {
          heading: "What you may do",
          body: (
            <ul className="list-disc space-y-1 pl-5">
              <li>Share links to any page on this site;</li>
              <li>
                Quote brief excerpts with clear attribution and a link back to the original page;
              </li>
              <li>Print or save copies of pages for personal, non-commercial reference.</li>
            </ul>
          ),
        },
        {
          heading: "What requires permission",
          body: (
            <p>
              Republishing full articles, translating our content, using it in commercial products
              or training datasets, or redistributing it in any systematic way requires our prior
              written permission. To request a license, email{" "}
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
          heading: "Reporting copyright infringement",
          body: (
            <>
              <p>
                If you believe content on this site infringes your copyright, send a notice to{" "}
                <a
                  href="mailto:hello@upcount.online"
                  className="underline underline-offset-2 hover:text-foreground"
                >
                  hello@upcount.online
                </a>{" "}
                including:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Your name and contact information;</li>
                <li>A description of the copyrighted work you claim has been infringed;</li>
                <li>The URL of the material you believe is infringing;</li>
                <li>
                  A statement that you have a good-faith belief the use is not authorized, and that
                  the information in your notice is accurate;
                </li>
                <li>Your physical or electronic signature.</li>
              </ul>
              <p>
                We review all complete notices and will remove or disable access to infringing
                material where appropriate.
              </p>
            </>
          ),
        },
        {
          heading: "Counter-notices",
          body: (
            <p>
              If your content was removed and you believe it was removed in error, you may send us a
              counter-notice explaining why the material does not infringe, together with your
              contact information. We may restore the material unless the original complainant takes
              further action.
            </p>
          ),
        },
      ]}
    />
  );
}
