import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Posts",
};

const posts = [
  {
    slug: "ai-native-hardware",
    title: "AI Native Hardware: The Physical Layer of AI Agents",
    date: "February 10, 2026",
    summary:
      "Stop building features. Start building physical primitives.",
    tags: ["AI", "Hardware", "AI Agents"],
  },
  {
    slug: "the-last-tiger",
    title: "The Last Tiger: Doomsday for Product Managers",
    date: "February 3, 2026",
    summary:
      "This isn't a rebirth. It's a death rattle.",
    tags: ["AI", "Product Management", "Career"],
  },
  {
    slug: "silicon-valley-shenzhen",
    title: "Silicon Valley's Superstition and Shenzhen's Dead End",
    date: "November 25, 2025",
    summary:
      "The bubble and truth of AI hardware.",
    tags: ["AI", "Hardware", "Silicon Valley", "Shenzhen"],
  },
  {
    slug: "my-time-at-k-scale",
    title: "My Time at K-Scale",
    date: "November 5, 2025",
    summary:
      "Where a group of twenty-somethings (and one forty-year-old dad) tried to make a robot walk.",
    tags: ["Robotics", "Startup", "Startup Lessons"],
  },
];

export default function Posts() {
  return (
    <div>
      <ul className="post-list">
        {posts.map((post) => (
          <li key={post.slug}>
            <span className="post-title">
              <Link href={`/posts/${post.slug}`}>{post.title}</Link>
            </span>
            <span className="post-meta">{post.date}</span>
            <p className="post-summary">{post.summary}</p>
            <div className="tags">
              {post.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
