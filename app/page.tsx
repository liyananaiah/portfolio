import Image from "next/image";
export default function Home() {
  return (
    <main className="min-h-screen bg-[#07090F] text-white">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#04050a]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 text-sm text-slate-300">
          <a
            href="#hero"
            className="font-semibold text-white transition hover:text-sky-300"
          >
            Liya Nanaiah Portfolio
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            <a href="#hero" className="transition hover:text-sky-300">
              About
            </a>
            <a href="#education" className="transition hover:text-sky-300">
              Education
            </a>
            <a href="#experience" className="transition hover:text-sky-300">
              Experience
            </a>
            <a href="#stack" className="transition hover:text-sky-300">
              Tech Stack
            </a>
            <a href="#projects" className="transition hover:text-sky-300">
              Projects
            </a>
            <a href="#arsaga" className="transition hover:text-sky-300">
              Why Arsaga Partners
            </a>
            <a href="#japan" className="transition hover:text-sky-300">
              Why Japan
            </a>

            <a href="#contact" className="transition hover:text-sky-300">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 pt-24 pb-24">
        {/* HERO */}
        <section id="hero" className="mb-24">
          <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-white/5 px-8 py-12 shadow-[0_40px_120px_-80px_rgba(96,165,250,0.45)] backdrop-blur-xl">
            <div className="pointer-events-none absolute inset-x-0 -top-10 h-[360px] bg-[radial-gradient(circle_at_top_left,rgba(96,165,250,0.22),transparent_30%),radial-gradient(circle_at_top_right,rgba(59,130,246,0.18),transparent_26%)]" />
            <div className="relative grid gap-10 lg:grid-cols-[1.5fr_0.95fr] lg:items-center">
              <div className="relative z-10">
                <h1 className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Liya Nanaiah
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                  Final-year Computer Science and Engineering student interested
                  in backend development, full-stack applications, and
                  AI-powered systems. I enjoy building practical software,
                  working with databases, designing APIs, and exploring
                  technologies that solve real-world problems.
                </p>
              </div>

              <div className="relative z-10 mx-auto w-full max-w-[360px]">
                <div className="absolute -left-12 -top-8 h-32 w-32 rounded-full bg-sky-500/10 blur-3xl" />
                <div className="rounded-[32px] border border-white/10 bg-slate-950/90 p-6 shadow-xl shadow-sky-500/10 backdrop-blur-xl">
                  <div className="overflow-hidden rounded-[28px] border border-white/10 bg-slate-900/90 h-[260px] flex items-center justify-center">
                    <Image
                      src="/profile.jpg"
                      alt="Liya Nanaiah"
                      width={240}
                      height={320}
                      className="h-[260px] w-[200px] rounded-2xl object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="mb-24">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Education
              </h2>
            </div>
            <div className="h-1 w-24 rounded-full bg-sky-500/20" />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <article className="group overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/30 hover:bg-slate-900/95">
              <h3 className="text-xl font-semibold text-white">
                NMAM Institute of Technology
              </h3>
              <p className="mt-3 text-slate-400">
                B.Tech – Computer Science & Engineering
              </p>
              <p className="mt-4 text-sm text-slate-500">CGPA: 8.68</p>
            </article>

            <article className="group overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/30 hover:bg-slate-900/95">
              <h3 className="text-xl font-semibold text-white">
                Christ Academy PU College
              </h3>
              <p className="mt-3 text-slate-400">Pre-University Education</p>
            </article>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="mb-24">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Experience
              </h2>
            </div>
            <div className="h-1 w-24 rounded-full bg-sky-500/20" />
          </div>

          <div className="grid gap-6">
            <article className="group overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/30 hover:bg-slate-900/95">
              <h3 className="text-xl font-semibold text-white">
                Research Intern · IIT Bombay
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-400">
                <li>• Developed and deployed a responsive web platform.</li>
                <li>• Worked on GEO database analysis.</li>
                <li>• Contributed to AI/ML research workflows.</li>
              </ul>
            </article>

            <article className="group overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/30 hover:bg-slate-900/95">
              <h3 className="text-xl font-semibold text-white">
                Software Development Intern · Biocon Ltd.
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-400">
                <li>• Built data-access application using Microsoft Azure.</li>
                <li>• Managed metadata for regulatory systems.</li>
                <li>• Improved data accessibility and traceability.</li>
              </ul>
            </article>
          </div>
        </section>

        {/* TECH STACK */}
        <section id="stack" className="mb-24">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Tech Stack
              </h2>
            </div>
            <div className="h-1 w-24 rounded-full bg-sky-500/20" />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                title: "Languages",
                tags: ["Python", "Java", "JavaScript", "PHP", "C", "C++"],
              },
              {
                title: "Frontend",
                tags: ["React", "HTML", "CSS", "Tailwind CSS"],
              },
              {
                title: "Backend",
                tags: ["Node.js", "Express.js", "FastAPI"],
              },
              {
                title: "Databases & Tools",
                tags: [
                  "MongoDB",
                  "MySQL",
                  "ChromaDB",
                  "Git",
                  "GitHub",
                  "Azure",
                  "RAG",
                  "OpenAI APIs",
                ],
              },
            ].map((section) => (
              <article
                key={section.title}
                className="group overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/30 hover:bg-slate-900/95"
              >
                <h3 className="text-lg font-semibold text-sky-200">
                  {section.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-3">
                  {section.tags.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-slate-900/90 px-3 py-1 text-sm text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mb-24">
          <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-[#08101C]/80 p-8 shadow-[0_40px_140px_-90px_rgba(96,165,250,0.45)] backdrop-blur-xl">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(circle_at_top_left,rgba(96,165,250,0.2),transparent_32%),radial-gradient(circle_at_top_right,rgba(59,130,246,0.14),transparent_24%)]" />
            <div className="relative z-10 mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-3">
                <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4 xl">
                  Projects
                </h2>
              </div>
              <div className="h-1 w-24 rounded-full bg-sky-500/20" />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {[
                {
                  title: "Research Paper RAG",
                  description:
                    "Retrieval-Augmented Generation backend for research paper analysis using semantic search, vector embeddings, and LLM-powered responses with source citations.",
                  items: [
                    "Semantic search & retrieval",
                    "ChromaDB vector storage",
                    "GPT-powered answer generation",
                  ],
                  tags: ["Python", "FastAPI", "ChromaDB"],
                  href: "https://github.com/liyananaiah/scholar-rag-api",
                },
                {
                  title: "RideSync",
                  description:
                    "Full-stack ride booking platform supporting riders, drivers, administrators, and real-time ride synchronization.",
                  items: [
                    "JWT Authentication",
                    "Real-time updates using Socket.IO",
                    "Interactive maps & ride tracking",
                  ],
                  tags: ["React", "Node.js", "MongoDB"],
                  href: "https://github.com/liyananaiah/RideSync",
                },
                {
                  title: "Food Delivery App",
                  description:
                    "Full-stack food ordering platform with authentication, cart management, checkout flow, and order tracking.",
                  items: [
                    "User authentication",
                    "Cart & checkout workflow",
                    "Order management system",
                  ],
                  tags: ["React", "Node.js", "MongoDB"],
                  href: "https://github.com/liyananaiah/food-delivery-app",
                },
                {
                  title: "E-Commerce Platform",
                  description:
                    "Amazon-inspired e-commerce platform featuring authentication, product browsing, shopping cart functionality, and checkout flow.",
                  items: [
                    "User authentication & sessions",
                    "Shopping cart management",
                    "MySQL database integration",
                  ],
                  tags: ["PHP", "MySQL", "Bootstrap"],
                  href: "https://github.com/liyananaiah/E-commerce",
                },
              ].map((project) => (
                <article
                  key={project.title}
                  className="group overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/30 hover:bg-slate-900/95"
                >
                  <h3 className="text-2xl font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-slate-300 leading-7">
                    {project.description}
                  </p>
                  <ul className="mt-5 space-y-2 text-sm text-slate-400">
                    {project.items.map((item) => (
                      <li key={item}>▹ {item}</li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-slate-900/90 px-3 py-1 text-xs text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.href}
                    target="_blank"
                    className="mt-6 inline-flex text-sm font-medium text-sky-300 transition hover:text-sky-200"
                  >
                    View on GitHub →
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WHY ARSAGA */}
        <section id="arsaga" className="mb-24">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Why Arsaga Partners
              </h2>
            </div>
            <div className="h-1 w-24 rounded-full bg-sky-500/20" />
          </div>

          <div className="group overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/30 hover:bg-slate-900/95">
            <p className="text-slate-400 leading-8">
              Arsaga Partners is a company known for its work in digital
              transformation, large-scale system development, and Generative AI.
              The opportunity to work on products that combine modern
              technologies with real business impact closely aligns with my
              technical interests and long-term career goals.
            </p>

            <p className="mt-6 text-slate-400 leading-8">
              Through my projects and internship experience, I have developed
              skills in backend development, full-stack applications, databases,
              and AI-powered systems. Arsaga provides an environment where I can
              apply these skills while learning from experienced engineers and
              contributing to challenging projects across different domains.
            </p>

            <p className="mt-6 text-slate-400 leading-8">
              I am particularly attracted to Arsaga's culture of growth,
              ownership, and continuous learning. The opportunity to take on
              increasing technical responsibility while contributing to
              meaningful solutions makes Arsaga an ideal place for me to build a
              long-term engineering career.
            </p>
          </div>
        </section>

        {/* WHY JAPAN */}
        <section id="japan" className="mb-24">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Why Japan
              </h2>
            </div>
            <div className="h-1 w-24 rounded-full bg-sky-500/20" />
          </div>

          <div className="group overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/30 hover:bg-slate-900/95">
            <p className="text-slate-400 leading-8">
              Japan's engineering culture is built around quality, precision,
              and continuous improvement—principles that strongly align with how
              I approach software development. I am particularly interested in
              working in an environment where technical excellence,
              responsibility, and long-term product thinking are valued.
            </p>

            <p className="mt-6 text-slate-400 leading-8">
              Beyond the technical aspect, I see Japan as a place where I can
              continuously challenge myself, grow professionally, and learn from
              teams that consistently deliver high-quality products and systems.
              I also admire the culture of discipline, mutual respect, and
              professionalism that contributes to a collaborative and highly
              productive work environment.
            </p>

            <p className="mt-6 text-slate-400 leading-8">
              Working in Japan would allow me to contribute to meaningful
              products while learning from experienced engineers and growing in
              an environment that consistently strives for excellence.
            </p>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mb-24">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Contact
              </h2>
            </div>
            <div className="h-1 w-24 rounded-full bg-sky-500/20" />
          </div>

          <div className="group overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/30 hover:bg-slate-900/95">
            <p className="text-slate-400 leading-8">Email: liya@example.com</p>

            <p className="mt-4 text-slate-400 leading-8">
              GitHub: https://github.com/liyananaiah
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
