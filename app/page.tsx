import Link from "next/link";
import { ArrowRight, Code2, BookOpen, Mail } from "lucide-react";
import GitHubStatsWidget from "@/components/GitHubStats";

export default function Home() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="container-custom py-20 sm:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 dark:text-white mb-6">
              Specialized GenAI Engineer
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-4">
              Building end-to-end AI systems with expertise in LLMs, Agentic AI, and production ML
            </p>
            <p className="text-lg text-slate-500 dark:text-slate-400 mb-8">
              Transforming complex AI challenges into scalable, intelligent solutions.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link href="/projects" className="btn-primary">
                View My Work <ArrowRight className="inline ml-2" size={18} />
              </Link>
              <Link href="/contact" className="btn-secondary">
                Get In Touch
              </Link>
            </div>
          </div>
          <div className="flex flex-col justify-center items-center gap-6">
            <div className="w-64 h-64 bg-gradient-to-br from-blue-400 to-blue-600 dark:from-blue-600 dark:to-blue-800 rounded-lg shadow-lg flex items-center justify-center">
              {/* Placeholder for professional photo */}
              <span className="text-white text-center">
                Professional Photo<br />
                <span className="text-sm">(Add Your Image)</span>
              </span>
            </div>
            <GitHubStatsWidget />
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="bg-slate-50 dark:bg-slate-900 py-16">
        <div className="container-custom">
          <div className="mb-12">
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">
              Showcasing my best work in AI and machine learning
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow hover:shadow-lg transition-shadow"
              >
                <div className="h-40 bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-600 rounded mb-4 flex items-center justify-center">
                  <Code2 size={32} className="text-slate-500 dark:text-slate-400" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-slate-900 dark:text-white">
                  Project {i}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm">
                  Description of your AI/ML project goes here...
                </p>
                <Link
                  href="/projects"
                  className="text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium"
                >
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/projects" className="btn-primary">
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="container-custom py-16">
        <div className="mb-12">
          <h2 className="section-title">Latest Articles</h2>
          <p className="section-subtitle">
            Technical insights on AI, ML, and software engineering
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2].map((i) => (
            <article
              key={i}
              className="border border-slate-200 dark:border-slate-700 rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-2 mb-2 text-sm text-slate-500 dark:text-slate-400">
                <BookOpen size={16} />
                <span>Article {i}</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
                Blog Post Title
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Short summary of your blog post content...
              </p>
              <Link
                href="/blog"
                className="text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium"
              >
                Read Article →
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-900 text-white py-16">
        <div className="container-custom text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Let&apos;s Build Something Amazing
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Have a project in mind? Let&apos;s discuss how I can help
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-slate-100 transition-colors">
            Get In Touch <Mail size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
