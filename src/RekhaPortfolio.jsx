import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  FileText,
  GraduationCap,
  Linkedin,
  Github,
  ChevronUp,
} from "lucide-react";

export default function RekhaCreativePortfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const sectionRefs = useRef({});

  const NAV = [
    "About",
    "Research",
    "Academic",
    "Experience",
    "Projects",
    "Skills",
    "Education",
    "Contact",
  ];

  const PAPERS = [
    {
      title: "Neural Network Techniques for Cloud Resource Scalability",
      desc: "Optimized NN-based resource management to improve scalability across multi-cloud deployments; includes an adaptive load model and empirical benchmarks.",
      file: "/papers/neural-network-cloud-resource.pdf",
    },
    {
      title: "Streamlining Software Migration with Model-Driven Techniques",
      desc: "Automates legacy-to-cloud migration using model-driven engineering (MDE) with transformation rules, reducing manual rework.",
      file: "/papers/software-migration-mde.pdf",
    },
  ];

  const PROJECTS = [
    {
      name: "Aether — AI Video Support Companion",
      date: "2024",
      bullets: [
        "Real-time, interactive video support with React + Node/Express.",
        "OpenVINO + LangChain + YOLO for multimodal understanding.",
        "Reduced support response time by 60% through AI-powered assistance.",
      ],
      tags: ["React", "Node", "OpenVINO", "LangChain", "YOLO"],
      github: "https://github.com/RekhaDeenadayal/aether",
    },
    {
      name: "Self Embrace — Safety & Guidance",
      date: "2024",
      bullets: [
        "SOS messaging and AI assistants on Amazon Bedrock.",
        "FastAPI backend, Next.js front end; streamlined CI/CD.",
        "Served 500+ active users with 99.9% uptime.",
      ],
      tags: ["FastAPI", "Next.js", "MongoDB", "Bedrock", "AWS"],
      github: "https://github.com/RekhaDeenadayal/self-embrace",
    },
    {
      name: "Stock Search — Market Dashboard",
      date: "2023",
      bullets: [
        "Autocomplete, watchlists, news, and charts.",
        "AWS Elastic Beanstalk deployment; REST data services.",
        "Processed 10K+ daily API calls with optimized caching.",
      ],
      tags: ["React", "Node", "AWS", "Highcharts"],
      github: "https://github.com/RekhaDeenadayal/stock-search",
    },
    {
      name: "Cycle-Accurate RISC-V CPU Simulator",
      date: "2024",
      bullets: [
        "Designed and implemented a cycle-accurate simulator for a 32-bit RISC-V processor.",
        "Integrated pipeline execution, hazard detection, and performance benchmarking.",
        "Analyzed CPI, IPC, and throughput to evaluate performance.",
      ],
      tags: ["RISC-V", "Verilog", "Hardware Simulation", "Computer Architecture"],
      github: "https://github.com/RekhaDeenadayal/riscv-simulator",
    },
    {
      name: "Norm-Constrained Pixel Patch Attacks on ResNet-34",
      date: "2024",
      bullets: [
        "Implemented FGSM, PGD, and Patch-PGD adversarial attacks on ResNet-34 & DenseNet-121.",
        "Evaluated transferability/robustness; measured Top-1/Top-5 accuracy impact.",
        "Analyzed defense trade-offs and failure modes.",
      ],
      tags: ["PyTorch", "Deep Learning", "Adversarial ML"],
      github: "https://github.com/RekhaDeenadayal/adversarial-attacks",
    },
  ];

  const SKILLS = [
    { icon: "💻", title: "Programming Languages", items: ["JavaScript", "TypeScript", "C", "SQL", "HTML/CSS", "ABAP", "Verilog"] },
    { icon: "⚛️", title: "Frameworks", items: ["React", "Next.js", "Node.js", "Express", "Redux", "Tailwind"] },
    { icon: "🗄️", title: "Databases", items: ["MongoDB", "MySQL"] },
    { icon: "☁️", title: "Cloud Platforms", items: ["AWS"] },
    { icon: "🧠", title: "Project Management Tools", items: ["JIRA", "Git", "Agile Methodology"] },
  ];

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.12 }
    );
    Object.values(sectionRefs.current).forEach((ref) => ref && observer.observe(ref));
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const GlassCard = ({ children, className = "" }) => (
    <div className={`rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.25)] ${className}`}>
      {children}
    </div>
  );

  const HoverGlow = ({ children, className = "" }) => (
    <GlassCard className={`transition-colors hover:bg-white/10 hover:ring-2 hover:ring-cyan-300/50 ${className}`}>
      {children}
    </GlassCard>
  );

  const Badge = ({ children }) => (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-gray-200">{children}</span>
  );

  return (
    <div className="min-h-screen bg-[radial-gradient(80%_100%_at_10%_-10%,#1a1b1f_0%,#0e0f13_50%,#0a0b0e_100%)] text-gray-100">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl h-16 flex items-center justify-between px-4 sm:px-6">
          <a href="#top" className="font-semibold tracking-tight text-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded-lg px-2 py-1">Rekha Deenadayal</a>
          <nav className="hidden md:flex gap-2 lg:gap-3 text-sm">
            {NAV.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition">{item}</a>
            ))}
          </nav>
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        {mobileMenuOpen && (
          <nav className="md:hidden border-t border-white/10 bg-black/40 backdrop-blur-xl">
            <div className="px-4 sm:px-6 py-4 grid gap-2">
              {NAV.map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)} className="px-4 py-2 rounded-lg hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition text-sm">{item}</a>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Hero — Option 2 with Dual Glow */}
      <section
        id="top"
        ref={(el) => (sectionRefs.current.top = el)}
        className={`relative overflow-hidden py-16 sm:py-20 transition-opacity duration-1000 ${visibleSections.has('top') ? 'opacity-100' : 'opacity-0'}`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col items-center">
            <div className="relative mb-5 grid place-items-center group">
              {/* Base soft pulse glow (always on, subtle) */}
              <div
                aria-hidden
                className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.22),rgba(168,85,247,0.14),transparent_70%)] blur-xl animate-softPulse"
              />
              {/* Hover intensifier */}
              <div
                aria-hidden
                className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.30),rgba(168,85,247,0.20),transparent_70%)] blur-[22px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <img
                src="/hero.jpeg"
                alt="Rekha Deenadayal portrait"
                className="relative w-28 sm:w-32 md:w-36 aspect-square rounded-full object-cover ring-1 ring-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-105"
                width="256"
                height="256"
                loading="eager"
              />
            </div>
            <p className="text-xs sm:text-sm uppercase tracking-widest text-gray-300/80 text-center">Hello, I’m</p>
            <h1 className="mt-2 text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-indigo-300 to-fuchsia-300">Rekha Deenadayal</span>
            </h1>
            <div className="relative mt-3 h-[3px] w-28 rounded-full bg-white/10 overflow-hidden mx-auto">
              <span className="absolute inset-y-0 left-0 w-0 bg-gradient-to-r from-cyan-400 to-fuchsia-400 animate-[bar_1.2s_ease-out_forwards]" />
            </div>
            <p className="mt-5 text-base sm:text-lg text-gray-300 max-w-2xl mx-auto text-center">
              I build human-centered software — blending research, creativity, and precision to craft systems that think, feel, and connect.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs justify-center">
              {["NYU", "Ex-Accenture", "Software Engineer"].map((t) => (
                <span key={t} className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-gray-200">{t}</span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3 sm:gap-4 justify-center">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-sky-500 text-slate-900 px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-semibold shadow-xl hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition">
                Explore Projects <ArrowRight className="h-4 w-4" />
              </a>
              <a href="/resume.pdf" download className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 sm:px-5 py-2.5 sm:py-3 text-sm hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition" aria-label="Download résumé as PDF">
                Download Résumé
              </a>
            </div>
          </div>
        </div>
        {/* Ambient gradients */}
        <div aria-hidden className="pointer-events-none absolute -top-40 -left-32 h-[36rem] w-[36rem] rounded-full bg-[conic-gradient(from_180deg,rgba(59,130,246,0.15),rgba(168,85,247,0.12),transparent)] blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-40 -right-20 h-[28rem] w-[28rem] rounded-full bg-[conic-gradient(from_90deg,rgba(56,189,248,0.15),rgba(99,102,241,0.12),transparent)] blur-3xl" />
      </section>

      {/* About */}
      <section
        id="about"
        ref={(el) => (sectionRefs.current.about = el)}
        className={`py-12 sm:py-16 transition-all duration-1000 ${visibleSections.has('about') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold mb-4">About</h2>
          <p className="text-gray-300 leading-relaxed mb-4 max-w-3xl">
            I’m Bhagya Rekha Deenadayal—an engineer by training and an educator at heart. I build with equal parts curiosity and care, drawn to the quiet craft of turning ideas into experiences that feel effortless. Code, for me, is a way to listen first and then translate: from research and constraints to something clear, friendly, and dependable.
          </p>
          <p className="text-gray-300 leading-relaxed mb-4 max-w-3xl">
            I’m most alive in the space where rigor meets empathy. I love guiding students through hard problems, designing interfaces that invite trust, and shaping systems that stand up to real-world complexity. I believe thoughtful engineering is less about cleverness and more about attention—to people, to details, to impact that lasts.
          </p>
          <p className="text-gray-300 leading-relaxed mb-4 max-w-3xl">
            Today, I’m pursuing my M.S. at NYU while exploring how intelligent systems can be both resilient and humane. I’m here to keep learning, share what I learn, and build things that make someone’s day a little easier.
          </p>
          <GlassCard className="p-5 mt-6">
            <h3 className="font-semibold text-lg mb-2 text-cyan-200">Currently</h3>
            <ul className="text-sm text-gray-300 space-y-2">
              <li>🎓 Teaching Advanced Control Systems & PDEs at NYU — mentoring 80+ students across two courses</li>
              <li>🔬 Researching neural network optimization for cloud infrastructure with applications in auto-scaling</li>
              <li>💻 Building AI-powered applications with modern web technologies and LLM integration</li>
              <li>📚 Deepening expertise in machine learning, distributed systems, and embedded computing</li>
            </ul>
          </GlassCard>
        </div>
      </section>

      {/* Research & Collaboration */}
      <section
        id="research"
        ref={(el) => (sectionRefs.current.research = el)}
        className={`py-12 sm:py-16 transition-all duration-1000 ${visibleSections.has('research') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold mb-6">Research & Publications</h2>
          <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6">
            {PAPERS.map((p) => (
              <HoverGlow key={p.title} className="p-6">
                <div className="flex items-start gap-2 mb-2">
                  <FileText className="h-5 w-5 text-cyan-200" />
                  <h3 className="font-semibold text-lg">{p.title}</h3>
                </div>
                <p className="text-sm text-gray-400 mb-2">{p.authors}</p>
                <p className="text-sm text-gray-300 mb-4">{p.desc}</p>
                <a href={p.file} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-sm hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition" aria-label={`View PDF of ${p.title}`}>
                  View PDF <ArrowRight className="h-4 w-4" />
                </a>
              </HoverGlow>
            ))}
          </div>

          <HoverGlow className="p-6 mt-6">
            <h3 className="font-semibold text-lg mb-1">Collaboration Highlights</h3>
            <ul className="list-disc pl-5 text-sm text-gray-300 leading-relaxed space-y-1">
              <li>Co-authored and presented at ISCComm-2023 on neural-network-driven resource allocation and MDE-based migration.</li>
              <li>Mentored peer teams on evaluation design, reproducible experiments, and clean documentation.</li>
              <li>Active collaborations across software engineering, ML systems, and digital design coursework.</li>
            </ul>
          </HoverGlow>
        </div>
      </section>

      {/* Academic */}
      <section
        id="academic"
        ref={(el) => (sectionRefs.current.academic = el)}
        className={`py-12 sm:py-16 transition-all duration-1000 ${visibleSections.has('academic') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold mb-6">Teaching & Academic Roles</h2>
          <HoverGlow className="p-6 mb-6">
            <h3 className="font-semibold text-lg text-cyan-200">Recitation Leader — Advanced PDE (NYU Courant)</h3>
            <p className="text-sm text-gray-400">Sep 2025 – Present</p>
            <ul className="list-disc pl-5 text-gray-300 text-sm mt-3 space-y-1">
              <li>Conduct weekly recitations and discussions on PDEs, Fourier series, and transforms.</li>
              <li>Developed problem sets and grading rubrics aligned with lecture objectives.</li>
              <li>Hosted exam review sessions and 1:1 mentorship for students needing support.</li>
            </ul>
          </HoverGlow>
          <HoverGlow className="p-6 mb-6">
            <h3 className="font-semibold text-lg text-cyan-200">Recitation Leader — Advanced Complex Variables (NYU Courant)</h3>
            <p className="text-sm text-gray-400">Jan 2025 – May 2025</p>
            <ul className="list-disc pl-5 text-gray-300 text-sm mt-3 space-y-1">
              <li>Led sessions covering analytic functions, contour integration, and complex transformations.</li>
              <li>Prepared quizzes, examples, and clarified advanced mathematical concepts.</li>
              <li>Coordinated Piazza/Gradescope; turned around feedback within 48 hours.</li>
            </ul>
          </HoverGlow>
          <HoverGlow className="p-6">
            <h3 className="font-semibold text-lg text-cyan-200">Graduate Assistant — Advanced Control Systems (NYU Tandon)</h3>
            <p className="text-sm text-gray-400">Jan 2025 – May 2025</p>
            <ul className="list-disc pl-5 text-gray-300 text-sm mt-3 space-y-1">
              <li>Assisted in lab setup, assignment design, and grading for control systems coursework.</li>
              <li>Helped students develop stability models and perform simulations using MATLAB/Simulink.</li>
              <li>Held weekly office hours; mentored 40+ students on state‑space modeling and feedback design.</li>
            </ul>
          </HoverGlow>
        </div>
      </section>

      {/* Experience */}
      <section
        id="experience"
        ref={(el) => (sectionRefs.current.experience = el)}
        className={`py-12 sm:py-16 transition-all duration-1000 ${visibleSections.has('experience') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold mb-6">Industry Experience</h2>
          <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Software Engineer — Accenture",
                period: "Mar 2022 – Aug 2024",
                points: [
                  "Front-end engineer integrating React UIs with backend SAP APIs and data services.",
                  "Improved data connectivity and UX flows; bridged front-end and back-end teams.",
                  "Leveraged SAP as the primary enterprise data platform in production workflows.",
                ],
              },
              {
                title: "Software Engineering Intern — Kaar Technologies",
                period: "Mar 2021 – Feb 2022",
                points: [
                  "Contributed to full-stack features using JavaScript and SAP-adjacent frameworks.",
                  "Practiced agile collaboration, sprint planning, and iterative delivery.",
                  "Implemented UI polish and wrote basic backend validation/testing scripts.",
                ],
              },
            ].map((job) => (
              <HoverGlow key={job.title} className="p-6">
                <h3 className="font-semibold text-lg">{job.title}</h3>
                <p className="text-sm text-gray-400">{job.period}</p>
                <ul className="list-disc pl-5 text-gray-300 text-sm mt-3 space-y-1">
                  {job.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </HoverGlow>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        ref={(el) => (sectionRefs.current.projects = el)}
        className={`py-12 sm:py-16 transition-all duration-1000 ${visibleSections.has('projects') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold mb-6">Projects</h2>
          <div className="grid sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {PROJECTS.map((p) => (
              <HoverGlow key={p.name} className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <span className="text-xs text-gray-400 bg-white/5 px-2 py-1 rounded-full">{p.date}</span>
                </div>
                <ul className="list-disc pl-5 text-gray-300 text-sm mt-2 space-y-1">
                  {p.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  {p.tags.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-cyan-200 hover:text-cyan-100 mt-3" aria-label={`View ${p.name} source code on GitHub`}>
                    <Github className="h-4 w-4" /> Code
                  </a>
                )}
              </HoverGlow>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        ref={(el) => (sectionRefs.current.skills = el)}
        className={`py-12 sm:py-16 transition-all duration-1000 ${visibleSections.has('skills') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold mb-6">Skills</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILLS.map((s) => (
              <HoverGlow key={s.title} className="p-6">
                <div className="flex items-center gap-2 text-cyan-200 mb-3">
                  <span className="text-2xl" aria-hidden>{s.icon}</span>
                  <span className="font-semibold">{s.title}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <span key={item} className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-100 hover:bg-white/10 transition">{item}</span>
                  ))}
                </div>
              </HoverGlow>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section
        id="education"
        ref={(el) => (sectionRefs.current.education = el)}
        className={`py-12 sm:py-16 transition-all duration-1000 ${visibleSections.has('education') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold mb-6">Education</h2>
          <HoverGlow className="p-6 mb-6">
            <div className="flex items-center gap-3">
              <GraduationCap className="h-5 w-5 text-cyan-200" />
              <div>
                <div className="font-semibold">New York University — M.S. in Computer Engineering</div>
                <div className="text-sm text-gray-400">2024–2026 · New York, NY</div>
              </div>
            </div>
            <p className="mt-3 text-sm text-gray-300">Graduate study with focus on intelligent systems, distributed computing, and digital design.</p>
          </HoverGlow>
          <HoverGlow className="p-6">
            <div className="flex items-center gap-3">
              <GraduationCap className="h-5 w-5 text-cyan-200" />
              <div>
                <div className="font-semibold">Vasireddy Venkatadri Institute of Technology — B.Tech in Electronics & Communication Engineering</div>
                <div className="text-sm text-gray-400">2017–2021 · Andhra Pradesh, India</div>
              </div>
            </div>
          </HoverGlow>
        </div>
      </section>

      {/* Contact (links only) */}
      <section
      id="contact"
      ref={(el) => (sectionRefs.current.contact = el)}
      className={`py-12 sm:py-16 transition-all duration-1000 ${visibleSections.has('contact') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <GlassCard className="p-8 sm:p-10 text-center">
      <h3 className="text-2xl sm:text-3xl font-bold mb-3 text-cyan-300">Let’s connect</h3>
      <p className="text-sm text-gray-400 mb-6 max-w-xl mx-auto">I’m open to collaborations, research, and interesting problems.</p>
      <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8 text-base">
      <a href="mailto:bd2585@nyu.edu" className="hover:text-cyan-300 transition">Email</a>
      <a href="https://www.linkedin.com/in/rekhadeenadayal/" target="_blank" rel="noreferrer" className="hover:text-cyan-300 transition">LinkedIn</a>
      <a href="https://github.com/RekhaDeenadayal" target="_blank" rel="noreferrer" className="hover:text-cyan-300 transition">GitHub</a>
      </div>
      </GlassCard>
      </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 sm:py-10 bg-black/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-sm text-gray-400 text-center">
          © {new Date().getFullYear()} Rekha Deenadayal • Built with React & Tailwind • <a href="#top" className="ml-2 text-cyan-200 hover:text-cyan-100 focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded px-1">Back to Top ↑</a>
        </div>
      </footer>

      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 p-3 rounded-full bg-gradient-to-r from-emerald-400 to-sky-500 text-slate-900 shadow-xl hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all z-50"
          aria-label="Scroll to top"
        >
          <ChevronUp className="h-5 w-5" />
        </button>
      )}

      <style>{`
        html { scroll-behavior: smooth; }
        @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
        @keyframes bar { to { width: 100%; } }
        @keyframes softPulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.06); opacity: 1; }
        }
        .animate-softPulse { animation: softPulse 5.2s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
