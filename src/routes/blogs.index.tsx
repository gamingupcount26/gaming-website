import { createFileRoute, redirect } from "@tanstack/react-router";

// Old /blogs address: permanently forward to /news, keeping filters.
export const Route = createFileRoute("/blogs/")({
  beforeLoad: ({ location }) => {
    throw redirect({ href: "/news" + (location.searchStr || ""), statusCode: 301 });
  },
});
