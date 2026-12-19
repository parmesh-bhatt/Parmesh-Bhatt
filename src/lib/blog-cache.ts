import type { BlogPost } from "@/types/blog"

const CACHE_KEY = "portfolio-blog-posts"
const CACHE_TTL = 5 * 60 * 1000

export async function getBlogPosts() {
  const cached = localStorage.getItem(CACHE_KEY)

  if (cached) {
    try {
      const entry = JSON.parse(cached) as { timestamp: number; posts: BlogPost[] }
      if (Date.now() - entry.timestamp < CACHE_TTL) return entry.posts
    } catch {
      localStorage.removeItem(CACHE_KEY)
    }
  }

  const response = await fetch("/api/blogs")
  if (!response.ok) throw new Error("Unable to load blog posts")

  const posts = (await response.json()) as BlogPost[]
  localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), posts }))
  return posts
}
