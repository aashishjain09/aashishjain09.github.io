import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";

// Sample projects - replace with your actual projects
const projects = [
  {
    id: 1,
    title: "Project Name 1",
    description: "Brief description of your AI/ML project",
    tags: ["GenAI", "LLM", "Python"],
    github: "https://github.com/aashishjain09",
    demo: "#",
  },
  {
    id: 2,
    title: "Project Name 2",
    description: "Brief description of your AI/ML project",
    tags: ["Computer Vision", "PyTorch", "Deep Learning"],
    github: "https://github.com/aashishjain09",
    demo: "#",
  },
  {
    id: 3,
    title: "Project Name 3",
    description: "Brief description of your AI/ML project",
    tags: ["NLP", "Transformers", "Fine-tuning"],
    github: "https://github.com/aashishjain09",
    demo: "#",
  },
  {
    id: 4,
    title: "Project Name 4",
    description: "Brief description of your AI/ML project",
    tags: ["Agentic AI", "Agents", "LLMs"],
    github: "https://github.com/aashishjain09",
    demo: "#",
  },
  {
    id: 5,
    title: "Project Name 5",
    description: "Brief description of your AI/ML project",
    tags: ["RAG", "Vector DB", "Semantic Search"],
    github: "https://github.com/aashishjain09",
    demo: "#",
  },
  {
    id: 6,
    title: "Project Name 6",
    description: "Brief description of your AI/ML project",
    tags: ["Production ML", "MLOps", "Deployment"],
    github: "https://github.com/aashishjain09",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-50 to-white dark:from-slate-900 dark:to-slate-950 py-16">
        <div className="container-custom">
          <h1 className="section-title">My Projects</h1>
          <p className="section-subtitle">
            Showcasing my AI/ML work and technical expertise
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white dark:bg-slate-800 rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden border border-slate-200 dark:border-slate-700"
            >
              {/* Project Header */}
              <div className="h-40 bg-gradient-to-br from-blue-400 to-blue-600 dark:from-blue-600 dark:to-blue-800 flex items-center justify-center">
                <span className="text-white font-semibold">Project {project.id}</span>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <Github size={16} /> Code
                  </a>
                  {project.demo !== "#" && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      <ExternalLink size={16} /> Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-50 dark:bg-slate-900 py-16">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4 text-slate-900 dark:text-white">
            Want to see more?
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
            Visit my GitHub for the complete list of projects
          </p>
          <a
            href="https://github.com/aashishjain09"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            View GitHub Profile
          </a>
        </div>
      </section>
    </div>
  );
}
