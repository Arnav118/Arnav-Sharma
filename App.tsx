
import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Terminal, 
  Cpu, 
  Database, 
  Layout, 
  Trophy, 
  Code2, 
  Server, 
  Mail, 
  Linkedin, 
  Github, 
  ExternalLink,
  ChevronDown,
  Layers,
  Sparkles,
  BookOpen,
  MapPin
} from 'lucide-react';
import { PROJECTS, SKILLS, EXPERIENCE, EDUCATION } from './constants';
import { Project, SkillCategory, Experience, Education } from './types';

// Utility for conditional classes
const cn = (...classes: (string | boolean | undefined)[]) => classes.filter(Boolean).join(' ');

const GlassCard = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={cn("bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 hover:border-violet-500/50 hover:bg-white/10 group", className)}>
    {children}
  </div>
);

const SectionHeader = ({ title, subtitle, icon: Icon }: { title: string, subtitle: string, icon: any }) => (
  <div className="mb-12">
    <div className="flex items-center gap-3 mb-2">
      <div className="p-2 bg-violet-600/20 rounded-lg text-violet-400">
        <Icon size={24} />
      </div>
      <h2 className="text-3xl font-orbitron font-bold tracking-tighter uppercase text-white">{title}</h2>
    </div>
    <div className="h-1 w-24 bg-gradient-to-r from-violet-600 to-cyan-400 rounded-full" />
    <p className="mt-4 text-slate-400 max-w-2xl">{subtitle}</p>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('projects');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-violet-500/30">
      {/* Navigation */}
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-300 px-6 py-4",
        scrolled ? "bg-slate-950/80 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-8 h-8 bg-violet-600 rounded flex items-center justify-center font-orbitron font-bold text-white group-hover:rotate-45 transition-transform">
              A
            </div>
            <span className="font-orbitron font-bold text-xl tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              ARNAV
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {['Skills', 'Projects', 'Experience', 'About'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-slate-400 hover:text-violet-400 transition-colors uppercase tracking-widest"
              >
                {item}
              </a>
            ))}
          </div>

          <button className="px-5 py-2 bg-violet-600 hover:bg-violet-500 text-white rounded-lg text-sm font-bold transition-all shadow-lg shadow-violet-600/20 active:scale-95">
            SUMMON ME
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-[128px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[128px]" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-violet-600/10 border border-violet-500/20 rounded-full text-violet-400 text-xs font-bold uppercase tracking-widest mb-6 animate-pulse">
              <Zap size={14} /> S-Class Backend Architect
            </div>
            <h1 className="text-6xl lg:text-8xl font-orbitron font-bold mb-6 tracking-tighter leading-none">
              <span className="text-white">ARNAV</span><br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-500 to-cyan-400">SHARMA</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-xl mb-10 leading-relaxed">
              Final-year ECE student specialized in <span className="text-white font-semibold">Java Backend Development</span> and <span className="text-white font-semibold">AI Engineering</span>. Architecting high-concurrency microservices and production-grade RAG pipelines.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-xl">
                <Linkedin size={20} className="text-blue-400" />
                <span className="text-sm font-medium">LinkedIn</span>
              </div>
              <div className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-xl">
                <Github size={20} className="text-white" />
                <span className="text-sm font-medium">GitHub</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 w-full aspect-square max-w-md mx-auto">
              {/* Profile Hexagon Decoration */}
              <div className="absolute inset-0 bg-gradient-to-tr from-violet-600 to-cyan-400 rounded-3xl rotate-6 opacity-20 blur-xl animate-pulse" />
              <GlassCard className="w-full h-full relative p-1">
                <img 
                  src="https://picsum.photos/800/800?seed=anime_portrait" 
                  alt="Arnav Sharma" 
                  className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-slate-950/80 backdrop-blur-xl rounded-xl border border-white/10">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">Power Level</span>
                    <span className="text-xs text-violet-400 font-bold uppercase tracking-widest">9000+</span>
                  </div>
                  <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-violet-600 to-cyan-400 w-[92%]" />
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-20 space-y-32">
        
        {/* Stats / Skills Section */}
        <section id="skills">
          <SectionHeader 
            title="Aptitude & Mastery" 
            subtitle="Categorized skill matrix across backend infrastructure, AI, and distributed systems."
            icon={Cpu}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILLS.map((cat, idx) => (
              <GlassCard key={idx} className="p-8 group">
                <div className="flex items-center gap-3 mb-6">
                  {idx === 0 && <Terminal className="text-violet-400" />}
                  {idx === 1 && <Server className="text-violet-400" />}
                  {idx === 2 && <Sparkles className="text-violet-400" />}
                  {idx === 3 && <Database className="text-violet-400" />}
                  <h3 className="font-orbitron font-bold text-lg tracking-widest uppercase">{cat.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-white/5 text-slate-300 text-xs font-semibold rounded-md border border-white/5 group-hover:border-violet-500/30 transition-colors">
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* Projects Grid */}
        <section id="projects">
          <SectionHeader 
            title="High-Rank Missions" 
            subtitle="Key architectural achievements in microservices and artificial intelligence."
            icon={Trophy}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PROJECTS.map((project, idx) => (
              <GlassCard key={idx} className="relative">
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-orbitron font-bold text-white mb-2">{project.title}</h3>
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((s, i) => (
                          <span key={i} className="text-[10px] font-bold uppercase tracking-widest text-violet-400 px-2 py-0.5 bg-violet-500/10 rounded">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] text-slate-500 font-black uppercase mb-1 tracking-tighter">Rank</span>
                      <span className={cn(
                        "text-4xl font-black font-orbitron leading-none",
                        project.rank === 'S' ? "text-yellow-500" : "text-violet-500"
                      )}>{project.rank}</span>
                    </div>
                  </div>
                  
                  <ul className="space-y-3 mb-8">
                    {project.description.map((point, i) => (
                      <li key={i} className="flex gap-3 text-sm text-slate-400 leading-relaxed">
                        <span className="text-violet-500 mt-1">▹</span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white group-hover:text-violet-400 transition-colors">
                    Deployment Log <ExternalLink size={14} />
                  </button>
                </div>
                <div className="h-1.5 w-full bg-slate-800">
                  <div className="h-full bg-gradient-to-r from-violet-600 to-cyan-400 w-full origin-left group-hover:scale-x-100 scale-x-0 transition-transform duration-500" />
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* Experience & Education */}
        <section id="experience" className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <SectionHeader 
              title="Guild Chronicles" 
              subtitle="Leadership and technical community impact."
              icon={Layout}
            />
            <div className="space-y-6">
              {EXPERIENCE.map((exp, idx) => (
                <GlassCard key={idx} className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-lg font-bold text-white uppercase tracking-wider">{exp.role}</h4>
                      <p className="text-sm text-violet-400 font-medium">{exp.organization}</p>
                    </div>
                    <span className="text-xs font-bold text-slate-500 bg-slate-900 px-3 py-1 rounded-full">{exp.period}</span>
                  </div>
                  <ul className="space-y-3">
                    {exp.points.map((p, i) => (
                      <li key={i} className="flex gap-3 text-sm text-slate-400">
                        <span className="text-violet-500 mt-1">•</span> {p}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              ))}
            </div>
          </div>

          <div>
            <SectionHeader 
              title="Ancient Knowledge" 
              subtitle="Academic foundations and institutional growth."
              icon={BookOpen}
            />
            <div className="space-y-6">
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="relative pl-8 pb-8 border-l border-white/10 last:pb-0">
                  <div className="absolute top-0 left-[-4px] w-2 h-2 bg-violet-600 rounded-full ring-4 ring-violet-600/20" />
                  <h4 className="text-lg font-bold text-white">{edu.institution}</h4>
                  <div className="flex items-center gap-2 text-sm text-slate-400 mb-2 mt-1">
                    <MapPin size={14} /> {edu.location}
                  </div>
                  <p className="text-sm text-slate-300 mb-1">{edu.degree}</p>
                  <p className="text-xs text-violet-400 font-bold uppercase tracking-widest">{edu.period}</p>
                  {edu.extra && (
                    <div className="mt-3 px-3 py-1 bg-white/5 inline-block rounded text-xs font-bold text-white border border-white/5">
                      {edu.extra}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications Badge Cloud */}
        <section id="about">
          <SectionHeader 
            title="Artifacts & Scrolls" 
            subtitle="Validated expertise through industry-leading certifications."
            icon={Sparkles}
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "IBM: Multimodal AI Apps",
              "IBM: Vector DBs for RAG",
              "IBM: Gen AI Applications",
              "Oracle: AI Associate",
              "NPTEL: DBMS Specialist"
            ].map((cert, idx) => (
              <GlassCard key={idx} className="p-6 flex flex-col items-center justify-center text-center gap-3">
                <div className="w-12 h-12 bg-violet-600/20 rounded-full flex items-center justify-center text-violet-400">
                  <Trophy size={24} />
                </div>
                <span className="text-xs font-bold uppercase tracking-tight text-slate-200">{cert}</span>
              </GlassCard>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 pt-20 pb-10 px-6 bg-slate-950">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <h2 className="text-4xl font-orbitron font-bold mb-10 text-center tracking-tighter">
            READY TO BUILD THE <span className="text-violet-500">NEXT GENERATION?</span>
          </h2>
          
          <div className="flex gap-6 mb-16">
            <a href="#" className="p-4 bg-white/5 rounded-2xl hover:bg-violet-600 transition-all group">
              <Mail className="group-hover:scale-110 transition-transform" />
            </a>
            <a href="#" className="p-4 bg-white/5 rounded-2xl hover:bg-violet-600 transition-all group">
              <Linkedin className="group-hover:scale-110 transition-transform" />
            </a>
            <a href="#" className="p-4 bg-white/5 rounded-2xl hover:bg-violet-600 transition-all group">
              <Github className="group-hover:scale-110 transition-transform" />
            </a>
          </div>

          <div className="flex flex-col items-center gap-4 text-slate-500 text-sm">
            <div className="flex items-center gap-4 font-orbitron tracking-widest">
              <span>DESIGNED BY AI</span>
              <div className="w-1.5 h-1.5 bg-violet-600 rounded-full" />
              <span>COMMANDED BY ARNAV</span>
            </div>
            <p>© 2024 S-CLASS INFRASTRUCTURE. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
