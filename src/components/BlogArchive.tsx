import { useEffect, useState } from "react"
import { ArrowUpRight, BookOpen, Grid2X2, List, Loader2 } from "lucide-react"
import { ModeToggle } from "@/components/mode-toggle"
import { navigateTo } from "@/lib/navigation"

type BlogPost = { title?: string; link?: string; date?: string; description?: string }

const BLOGS_BASE =
  typeof window !== "undefined" && window.location.hostname === "localhost"
    ? "/blogs"
    : "https://blogs.parmeshbhatt.com"

export default function BlogArchive() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  useEffect(() => {
    fetch("/api/blogs")
      .then((response) => (response.ok ? response.json() : []))
      .then((items) => setPosts(Array.isArray(items) ? items : []))
      .catch(() => setPosts([]))
      .finally(() => setIsLoading(false))
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
          <a href="https://parmeshbhatt.com" className="text-lg font-bold tracking-tight">
            Parmesh <span className="text-highlight">Bhatt.</span>
          </a>
          <ModeToggle />
        </div>
      </header>

      <main>
        <section className="border-b border-border/60 px-4 py-24 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-highlight">Parmesh Bhatt · Writing</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Ideas, notes, and things I build.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Practical notes on full-stack engineering, backend systems, cloud, and the lessons learned along the way.
          </p>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-highlight">THE ARCHIVE</p>
              <h2 className="mt-1 text-2xl font-bold">All posts</h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex rounded-lg border border-border bg-card p-1" role="group" aria-label="Blog view">
                <button type="button" onClick={() => setViewMode("grid")} aria-label="Grid view" className={`rounded-md p-2 transition-colors ${viewMode === "grid" ? "bg-highlight text-highlight-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                  <Grid2X2 className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => setViewMode("list")} aria-label="List view" className={`rounded-md p-2 transition-colors ${viewMode === "list" ? "bg-highlight text-highlight-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                  <List className="h-4 w-4" />
                </button>
              </div>
              <a href="https://parmesh-bhatt.hashnode.dev" target="_blank" rel="noopener noreferrer" className="hidden items-center gap-1 text-sm font-semibold text-highlight hover:underline sm:inline-flex">
                Read on Hashnode <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
          {isLoading ? (
            <div className="flex min-h-[40vh] items-center justify-center" role="status" aria-label="Loading blog posts">
              <div className="flex items-center gap-3 text-sm font-medium text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin text-highlight" />
                <span>Loading...</span>
              </div>
            </div>
          ) : (
          <div className={viewMode === "grid" ? "grid gap-5 md:grid-cols-2 lg:grid-cols-3" : "space-y-4"}>
            {posts.map((post) => (
              <a key={post.link || post.title} href={`${BLOGS_BASE}/${post.link?.split("/").pop()}`} onClick={(event) => { if (window.location.hostname === "localhost" || window.location.hostname === "blogs.parmeshbhatt.com") { event.preventDefault(); navigateTo(window.location.hostname === "localhost" ? `/blogs/${post.link?.split("/").pop()}` : `/${post.link?.split("/").pop()}`) } }} className="group flex min-h-56 flex-col rounded-2xl border border-border/80 bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-highlight/50 hover:shadow-md">
                <div className="flex items-center justify-between text-highlight">
                  <BookOpen className="h-5 w-5" />
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <h3 className="mt-7 text-lg font-semibold leading-snug">{post.title}</h3>
                {post.description && <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">{post.description}</p>}
                {post.date && <time className="mt-auto pt-5 text-xs text-muted-foreground">{new Date(post.date).toLocaleDateString("en-IN", { dateStyle: "medium" })}</time>}
              </a>
            ))}
          </div>
          )}
        </section>
      </main>

      <footer className="border-t border-border/70 px-4 py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Parmesh Bhatt. All rights reserved.
      </footer>
    </div>
  )
}
