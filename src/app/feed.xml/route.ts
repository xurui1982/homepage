const posts = [
  {
    slug: "ai-native-hardware",
    title: "AI Native Hardware: The Physical Layer of AI Agents",
    description:
      "Stop building features. Start building physical primitives.",
    date: "Mon, 10 Feb 2026 00:00:00 GMT",
  },
  {
    slug: "the-last-tiger",
    title: "The Last Tiger: Doomsday for Product Managers",
    description: "This isn't a rebirth. It's a death rattle.",
    date: "Tue, 03 Feb 2026 00:00:00 GMT",
  },
  {
    slug: "silicon-valley-shenzhen",
    title: "Silicon Valley's Superstition and Shenzhen's Dead End",
    description: "The bubble and truth of AI hardware.",
    date: "Tue, 25 Nov 2025 00:00:00 GMT",
  },
  {
    slug: "my-time-at-k-scale",
    title: "My Time at K-Scale",
    description:
      "Where a group of twenty-somethings (and one forty-year-old dad) tried to make a robot walk.",
    date: "Wed, 05 Nov 2025 00:00:00 GMT",
  },
];

export async function GET() {
  const siteUrl = "https://ruixu.us";
  const items = posts
    .map(
      (p) => `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${siteUrl}/posts/${p.slug}</link>
      <description>${escapeXml(p.description)}</description>
      <pubDate>${p.date}</pubDate>
      <guid>${siteUrl}/posts/${p.slug}</guid>
    </item>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Rui Xu</title>
    <link>${siteUrl}</link>
    <description>Personal blog of Rui Xu</description>
    <language>en-us</language>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

function escapeXml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
