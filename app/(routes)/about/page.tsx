import Link from "next/link";
import { Code2, Brain, Zap, Award } from "lucide-react";

export default function About() {
  const skills = [
    { category: "GenAI & LLMs", items: ["LLM Fine-tuning", "Prompt Engineering", "RAG Systems", "OpenAI APIs"] },
    { category: "Agentic AI", items: ["Multi-agent Systems", "Tool Use & Planning", "Reasoning Models", "Agent Frameworks"] },
    { category: "ML & Deep Learning", items: ["PyTorch", "TensorFlow", "Computer Vision", "NLP"] },
    { category: "Production Systems", items: ["Model Deployment", "MLOps", "Monitoring & Logging", "Cloud Infrastructure"] },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-50 to-white dark:from-slate-900 dark:to-slate-950 py-16">
        <div className="container-custom">
          <h1 className="section-title">About Me</h1>
          <p className="section-subtitle">
            Specialized GenAI & ML Engineer with passion for building intelligent systems
          </p>
        </div>
      </section>

      {/* Bio Section */}
      <section className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">
              Professional Background
            </h2>
            <div className="prose dark:prose-invert max-w-none space-y-4 text-slate-600 dark:text-slate-400">
              <p>
                I am a specialized GenAI Engineer with deep expertise in Machine Learning, Artificial Intelligence, Agentic AI systems, and end-to-end production experience. My focus is on designing and implementing scalable AI solutions that bridge the gap between cutting-edge research and real-world applications.
              </p>
              <p>
                With hands-on experience in large language models, generative AI, and autonomous agent systems, I've contributed to building robust, production-grade AI systems that drive measurable business value. I'm passionate about staying at the forefront of AI innovation while maintaining a pragmatic approach to system design and deployment.
              </p>
              <p>
                My expertise spans the entire ML/AI pipeline—from data preparation and model development to deployment, monitoring, and optimization in production environments.
              </p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="space-y-4">
            <div className="bg-blue-50 dark:bg-slate-800 p-6 rounded-lg">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">5-10+</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Production Projects</div>
            </div>
            <div className="bg-blue-50 dark:bg-slate-800 p-6 rounded-lg">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">10+</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Years in Tech</div>
            </div>
            <div className="bg-blue-50 dark:bg-slate-800 p-6 rounded-lg">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">100%</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Committed to Learning</div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="bg-slate-50 dark:bg-slate-900 py-16">
        <div className="container-custom">
          <h2 className="section-title">Core Competencies</h2>
          <p className="section-subtitle">Technologies and frameworks I work with</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((skillGroup) => (
              <div key={skillGroup.category} className="bg-white dark:bg-slate-800 p-6 rounded-lg">
                <h3 className="font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <Code2 size={20} className="text-blue-600 dark:text-blue-400" />
                  {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="container-custom py-16">
        <h2 className="section-title mb-12">My Approach</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                <Brain size={32} className="text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
              Innovation-Driven
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Leveraging latest AI/ML advances to solve complex problems creatively
            </p>
          </div>

          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                <Zap size={32} className="text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
              Production-Ready
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Focusing on scalability, reliability, and real-world impact
            </p>
          </div>

          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                <Award size={32} className="text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
              Best Practices
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Following industry standards and continuous improvement mindset
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container-custom py-16 text-center">
        <h2 className="text-3xl font-bold mb-4 text-slate-900 dark:text-white">
          Interested in Working Together?
        </h2>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
          Let&apos;s discuss your AI/ML needs and how I can help
        </p>
        <Link href="/contact" className="btn-primary">
          Start a Conversation
        </Link>
      </section>
    </div>
  );
}
