import Link from "next/link";
import { Calendar, Clock } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "Getting Started with LLMs",
    excerpt: "An introduction to large language models and their applications...",
    date: "2024-01-15",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Building Production-Ready AI Systems",
    excerpt: "Best practices for deploying ML models in production environments...",
    date: "2024-01-10",
    readTime: "8 min read",
  },
  {
    id: 3,
    title: "Fine-tuning Models on Custom Data",
    excerpt: "A comprehensive guide to fine-tuning pretrained models...",
    date: "2024-01-05",
    readTime: "6 min read",
  },
  {
    id: 4,
    title: "Understanding Agentic AI",
    excerpt: "Exploring autonomous agents and their capabilities...",
    date: "2023-12-28",
    readTime: "7 min read",
  },
];

export default function Blog() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-50 to-white dark:from-slate-900 dark:to-slate-950 py-16">
        <div className="container-custom">
          <h1 className="section-title">Blog</h1>
          <p className="section-subtitle">
            Technical insights and thoughts on AI, ML, and software engineering
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="container-custom py-16">
        <div className="space-y-6">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="border border-slate-200 dark:border-slate-700 rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-3">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {post.title}
                </h2>
                <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar size={16} />
                    {new Date(post.date).toLocaleDateString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={16} />
                    {post.readTime}
                  </span>
                </div>
              </div>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                {post.excerpt}
              </p>
              <Link
                href="/blog"
                className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                Read Full Article →
              </Link>
            </article>
          ))}
        </div>

        {/* More Posts CTA */}
        <div className="mt-12 text-center">
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            More articles coming soon...
          </p>
        </div>
      </section>
    </div>
  );
}
