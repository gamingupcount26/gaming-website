import type { Post } from "./contracts";
import { gamingMedia } from "@/templates/gamerspinas/media";

const examples = [
  [
    "Inside a new world of monster hunting",
    "Game Releases",
    "dragon",
    "Big creatures, bigger adventures. A sample look at what makes a great co-op hunt.",
  ],
  [
    "The Filipino competitive scene is ready for its next chapter",
    "Esports",
    "character",
    "Meet the passion, teamwork, and community behind the next generation of players.",
  ],
  [
    "Your next console: what to consider before upgrading",
    "Industry",
    "console",
    "Performance, game libraries, and the details that matter to your setup.",
  ],
  [
    "A fresh adventure awaits: the art of a great game update",
    "Updates",
    "character",
    "New worlds, new characters, and reasons to jump back into your favorite game.",
  ],
  [
    "Why Filipino gamers keep coming back to tactical shooters",
    "Features",
    "character",
    "A closer look at competitive play and the communities that make it special.",
  ],
  [
    "Under the lights: the energy of Philippine esports",
    "Esports",
    "arena",
    "From the opening match to the final round, a celebration of local gaming culture.",
  ],
  [
    "The indie games to put on your radar",
    "Guides",
    "console",
    "A sample discovery guide for your next late-night gaming session.",
  ],
  [
    "Beyond the hype: what makes a game worth your time?",
    "Reviews",
    "dragon",
    "Our sample review format puts gameplay, accessibility, and value first.",
  ],
  [
    "A better handheld setup for every kind of player",
    "Hardware",
    "console",
    "Small screens, big adventures: a demonstration guide to portable gaming.",
  ],
  [
    "Building a comfortable PC gaming space",
    "Hardware",
    "console",
    "A sample checklist for a setup that feels as good as it performs.",
  ],
  [
    "Five worlds to explore with your friends",
    "Game Releases",
    "dragon",
    "Discover how cooperative adventures bring players together.",
  ],
  [
    "What makes a seasonal event worth returning for?",
    "Updates",
    "character",
    "A sample look at fresh challenges and meaningful rewards.",
  ],
  [
    "From campus teams to the main stage",
    "Esports",
    "arena",
    "Meet the spirit of competition in this demonstration feature.",
  ],
  [
    "The changing landscape of game discovery",
    "Industry",
    "arena",
    "How communities find and share their next favorite game.",
  ],
  [
    "A beginner’s guide to team communication",
    "Guides",
    "character",
    "Simple habits for a more enjoyable multiplayer session.",
  ],
  [
    "Finding your next story-rich adventure",
    "Game Releases",
    "dragon",
    "Characters, quests, and the joy of a memorable journey.",
  ],
  [
    "How accessibility makes games better for everyone",
    "Features",
    "character",
    "A demonstration of inclusive design in the worlds we play.",
  ],
  [
    "Choosing a controller that fits your play style",
    "Hardware",
    "console",
    "Comfort and control come first in this sample buying guide.",
  ],
  [
    "Behind the scenes of a local gaming community",
    "Industry",
    "arena",
    "The people who bring players together, on and off the screen.",
  ],
  [
    "The rhythm of a great mobile game update",
    "Updates",
    "character",
    "A sample look at shorter sessions and long-lasting adventures.",
  ],
] as const;

export const samplePosts: Post[] = examples.map(([title, category, image, excerpt], i) => ({
  id: `demo-${i + 1}`,
  slug: `demo-${i + 1}`,
  title,
  category,
  excerpt,
  featured_image: gamingMedia[image],
  status: "published",
  published_at: new Date(Date.UTC(2026, 11, 11, 8 - i)).toISOString(),
  updated_at: new Date(Date.UTC(2026, 11, 11, 8 - i)).toISOString(),
  platforms:
    i === 1 || i === 3 || i === 19
      ? ["Mobile", "PC"]
      : i === 2 || i === 8 || i === 17
        ? ["PlayStation", "Xbox", "Nintendo"]
        : i % 3 === 0
          ? ["PC", "PlayStation", "Xbox"]
          : ["PC"],
  views: ((i * 7 + 3) % 20) * 100,
  read_time: 3 + (i % 5),
  featured: i < 4,
  author_name: "GamersPinas Editorial",
  author_role: "Demo article",
  tags: ["Sample content"],
  content: `<p><strong>Sample article — not a verified news report.</strong> This story demonstrates the GamersPinas reading experience. Its artwork is AI-generated.</p><h2>A home for Filipino gamers</h2><p>${excerpt} GamersPinas is a space for the stories, people, and games that bring our community together.</p><h2>Play. Discover. Connect.</h2><p>This is preview content, not a report about an announced release, confirmed event, or real-world price. Published articles from the connected content system replace these samples automatically.</p>`,
}));

export function isSamplePost(post: Pick<Post, "id">) {
  return post.id.startsWith("demo-");
}
export function filterSamplePosts(query = "", category = ""): Post[] {
  const term = query.trim().toLowerCase();
  return samplePosts.filter(
    (p) =>
      (!category || p.category === category) &&
      (!term || `${p.title} ${p.excerpt}`.toLowerCase().includes(term)),
  );
}
