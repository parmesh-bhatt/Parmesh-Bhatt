import { useEffect, useState } from "react"
import { ArrowLeft, Calendar, Loader2 } from "lucide-react"
import { ModeToggle } from "@/components/mode-toggle"
import { navigateTo } from "@/lib/navigation"
import { getBlogPosts } from "@/lib/blog-cache"
import type { BlogPost } from "@/types/blog"

const BLOGS_BASE =
  typeof window !== "undefined" && window.location.hostname === "localhost"
    ? "/blogs"
    : "https://blogs.parmeshbhatt.com"

export default function BlogPostPage({ slug }: { slug: string }) {
  const [post, setPost] = useState<BlogPost | null>(null)

  useEffect(() => {
    const previousTitle = document.title
    document.title = "Blog Detail - Parmesh Bhatt"
    window.scrollTo({ top: 0, behavior: "instant" })
    getBlogPosts()
      .then((posts: BlogPost[]) => setPost(posts.find((item) => item.link?.split("/").pop() === slug) || null))
    return () => {
      document.title = previousTitle
    }
  }, [slug])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
          <a href="https://parmeshbhatt.com" className="text-lg font-bold tracking-tight">Parmesh <span className="text-highlight">Bhatt.</span></a>
          <ModeToggle />
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-16 sm:py-24">
        <a href={BLOGS_BASE} onClick={(event) => { if (window.location.hostname === "localhost" || window.location.hostname === "blogs.parmeshbhatt.com") { event.preventDefault(); navigateTo(window.location.hostname === "localhost" ? "/blogs" : "/") } }} className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-highlight hover:underline">
          <ArrowLeft className="h-4 w-4" /> All posts
        </a>
        {post ? (
          <article>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{post.title}</h1>
            {post.date && <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground"><Calendar className="h-4 w-4" />{new Date(post.date).toLocaleDateString("en-IN", { dateStyle: "long" })}</p>}
            <div className="blog-prose mt-12" dangerouslySetInnerHTML={{ __html: post.content || post.description || "" }} />
          </article>
        ) : (
          <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-label="Loading article">
            <div className="flex items-center gap-3 text-sm font-medium text-muted-foreground">
              <Loader2 className="h-8 w-8 animate-spin text-highlight" />
              <span>Loading...</span>
            </div>
          </div>
        )}
      </main>
      <footer className="border-t border-border/70 px-4 py-8 text-center text-sm text-muted-foreground">© {new Date().getFullYear()} Parmesh Bhatt. All rights reserved.</footer>
    </div>
  )
}
