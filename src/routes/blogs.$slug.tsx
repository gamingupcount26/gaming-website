import { createFileRoute, redirect } from "@tanstack/react-router";

// Old /blogs/<slug> address: permanently forward to /news/<slug>.
export const Route = createFileRoute("/blogs/$slug")({
  beforeLoad: ({ params }) => {
    throw redirect({ to: "/news/$slug", params: { slug: params.slug }, statusCode: 301 });
  },
});
