import type { Post } from "./contracts";
import { gamingMedia } from "@/templates/gamerspinas/media";

const examples = [
  ["Inside a new world of monster hunting", "Game Releases", "dragon", "Big creatures, bigger adventures. A sample look at what makes a great co-op hunt."],
  ["The Filipino competitive scene is ready for its next chapter", "Esports", "character", "Meet the passion, teamwork, and community behind the next generation of players."],
  ["Your next console: what to consider before upgrading", "Industry", "console", "Performance, game libraries, and the details that matter to your setup."],
  ["A fresh adventure awaits: the art of a great game update", "Updates", "character", "New worlds, new characters, and reasons to jump back into your favorite game."],
  ["Why Filipino gamers keep coming back to tactical shooters", "Features", "character", "A closer look at competitive play and the communities that make it special."],
  ["Under the lights: the energy of Philippine esports", "Esports", "arena", "From the opening match to the final round, a celebration of local gaming culture."],
  ["The indie games to put on your radar", "Guides", "console", "A sample discovery guide for your next late-night gaming session."],
  ["Beyond the hype: what makes a game worth your time?", "Reviews", "dragon", "Our sample review format puts gameplay, accessibility, and value first."],
] as const;

export const samplePosts: Post[] = examples.map(([title, category, image, excerpt], i) => ({
  id: `demo-${i + 1}`, slug: `demo-${i + 1}`, title, category, excerpt,
  featured_image: gamingMedia[image], status: "published", published_at: "2026-12-11T08:00:00Z",
  author_name: "GamersPinas Editorial", author_role: "Demo article", tags: ["Sample content"],
  content: `<p><strong>Sample article — not a verified news report.</strong> This story demonstrates the GamersPinas reading experience. Its artwork is AI-generated.</p><h2>A home for Filipino gamers</h2><p>${excerpt} GamersPinas is a space for the stories, people, and games that bring our community together.</p><h2>Play. Discover. Connect.</h2><p>This is preview content, not a report about an announced release, confirmed event, or real-world price. Published articles from the connected content system replace these samples automatically.</p>`,
}));

export function isSamplePost(post: Pick<Post, "id">) { return post.id.startsWith("demo-"); }
export function filterSamplePosts(query = "", category = ""): Post[] {
  const term = query.trim().toLowerCase();
  return samplePosts.filter(p => (!category || p.category === category) && (!term || `${p.title} ${p.excerpt}`.toLowerCase().includes(term)));
}
