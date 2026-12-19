import type { VercelRequest, VercelResponse } from "@vercel/node"
import Parser from "rss-parser"

const parser = new Parser({
  customFields: {
    item: [["media:content", "mediaContent"], ["cover_image", "coverImage"]],
  },
})

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  try {
    const feed = await parser.parseURL("https://parmesh-bhatt.hashnode.dev/rss.xml")

    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400")
    return res.status(200).json(
      feed.items.map((post) => ({
        title: post.title,
        link: post.link,
        date: post.isoDate || post.pubDate,
        description: post.contentSnippet,
        content: post["content:encoded"] || post.content,
      }))
    )
  } catch (error) {
    console.error("Failed to fetch Hashnode posts:", error)
    return res.status(502).json({ error: "Unable to load blog posts" })
  }
}
