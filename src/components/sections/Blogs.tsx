import { useEffect, useState } from "react"
import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/SectionHeading"
import { snappySpring } from "@/lib/animations"

type BlogPost = {
  title?: string
  link?: string
  date?: string
  description?: string
}

const BLOG_URL =
  typeof window !== "undefined" && window.location.hostname === "localhost"
    ? "/blogs"
    : "https://blogs.parmeshbhatt.com"
const HASHNODE_URL = "https://parmesh-bhatt.hashnode.dev"
const FALLBACK_POSTS: BlogPost[] = [
  {
    title: "Harnessing the Power of Command Line: CMD Commands Explained",
    link: `${HASHNODE_URL}/harnessing-the-power-of-command-line-cmd-commands-explained`,
    description: "A practical guide to useful command-line commands for everyday development.",
  },
  {
    title: "Insights of the AWS Marketplace",
    link: `${HASHNODE_URL}/insights-of-the-aws-marketplace`,
    description: "Notes and insights from exploring the AWS Marketplace ecosystem.",
  },
  {
    title: "CityTrack: A Comprehensive Urban Monitoring Solution",
    link: `${HASHNODE_URL}/citytrack-a-comprehensive-urban-monitoring-solution`,
    description: "A look at a project designed to make reporting local issues easier.",
  },
]

export default function Blogs() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetch("/api/blogs")
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("Feed unavailable"))))
      .then((latestPosts) => {
        setPosts(
          Array.isArray(latestPosts) && latestPosts.length > 0
            ? latestPosts.slice(0, 3)
            : FALLBACK_POSTS
        )
      })
      .catch(() => setPosts(FALLBACK_POSTS))
      .finally(() => setIsLoading(false))
  }, [])

  return (
    <section id="blogs" className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Latest writing" subtitle="A few things I have been learning and building." />

        <div className="grid gap-5 md:grid-cols-3">
          {isLoading
            ? [1, 2, 3].map((item) => (
              <div key={item} className="min-h-52 animate-pulse rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
                <div className="h-5 w-5 rounded bg-muted" />
                <div className="mt-8 h-5 w-4/5 rounded bg-muted" />
                <div className="mt-4 h-4 w-full rounded bg-muted" />
                <div className="mt-2 h-4 w-2/3 rounded bg-muted" />
              </div>
            ))
            : posts.map((post, index) => (
              <motion.a
              key={post.link || post.title}
              href={`${BLOG_URL}/${post.link?.split("/").pop() || ""}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ ...snappySpring, delay: index * 0.05 }}
              className="group flex min-h-52 flex-col rounded-2xl border border-border/80 bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-highlight/50 hover:shadow-md"
            >
              <div className="mb-4 flex items-center justify-between text-highlight">
                <BookOpen className="h-5 w-5" />
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <h3 className="line-clamp-3 text-lg font-semibold leading-snug text-foreground">{post.title}</h3>
              {post.description && (
                <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted-foreground">{post.description}</p>
              )}
              {post.date && (
                <p className="mt-auto pt-3 text-xs text-muted-foreground">
                  {new Date(post.date).toLocaleDateString("en-IN", { dateStyle: "medium" })}
                </p>
              )}
              </motion.a>
            ))}
        </div>

        <div className="mt-6 text-center">
          <motion.div
            whileHover={{ y: -2, transition: { duration: 0.2, ease: "easeOut" } }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              size="lg"
              onClick={() => {
                window.location.href = BLOG_URL
              }}
              className="relative overflow-hidden group bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white font-semibold px-7 py-3.5 rounded-xl sheryians-btn-glow transition-all duration-300 cursor-pointer border-0 shadow-lg"
            >
              Show more
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1.5 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
