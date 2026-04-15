import React, { useState, useEffect } from 'react';
import { Mail, Code2, ExternalLink, ChevronDown, ChevronUp, Award, BookOpen, BrainCircuit } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Section = ({ id, children, delay = 0 }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    className="py-12 md:py-20"
  >
    {children}
  </motion.section>
);

const ProjectCard = ({ title, tagline, description, tech, githubLink }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="glass-panel p-6 sm:p-8 hover-lift flex flex-col h-full group">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">{title}</h3>
        <a 
          href={githubLink}
          className="text-slate-400 hover:text-blue-500 transition-colors flex items-center gap-2 text-sm font-semibold bg-slate-800/50 px-3 py-1.5 rounded-full border border-slate-700 hover:border-blue-500/50"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github className="w-4 h-4" />
          <span>Source</span>
        </a>
      </div>
      <p className="text-blue-400 font-medium mb-4">{tagline}</p>
      
      <div className="flex flex-wrap gap-2 mb-6">
        {tech.map((t) => (
          <span key={t} className="px-3 py-1 text-xs font-medium bg-slate-900 border border-slate-700 rounded-full text-slate-300">
            {t}
          </span>
        ))}
      </div>

      <div className="mt-auto">
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors w-full py-2 border-t border-slate-700/50 mt-4"
        >
          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          {isExpanded ? 'Hide Details' : 'View Details'}
        </button>
        
        {isExpanded && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="pt-4 text-slate-300 text-sm leading-relaxed"
          >
            {description}
          </motion.div>
        )}
      </div>
    </div>
  );
};

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const skills = {
    "Languages": ["Python", "C++", "Java"],
    "Web Dev": ["React", "JavaScript"],
    "Data": ["NumPy", "Pandas", "Power BI"],
    "Core": ["DSA", "ML Fundamentals"]
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-50 font-sans selection:bg-blue-500/30 overflow-hidden">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0F172A]/80 backdrop-blur-lg border-b border-slate-800/80 transition-all duration-300">
        <div className="max-w-5xl mx-auto px-6 sm:px-12 lg:px-24 h-16 flex items-center justify-between">
          <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600 cursor-pointer" onClick={scrollToTop}>Nanna Aadarsh</span>
          <div className="hidden sm:flex gap-6 text-sm font-medium text-slate-300">
            {['Hero', 'Education', 'Skills', 'Projects'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="hover:text-blue-400 hover:-translate-y-0.5 transition-all outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded p-1"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 sm:px-12 lg:px-24 pt-16">
        
        {/* Header & Hero */}
        <header id="hero" className="min-h-[90vh] flex flex-col justify-center animate-fade-in relative">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px] pointer-events-none" />
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium mb-6">
              <BrainCircuit className="w-4 h-4" />
              <span>Available for 2025 Internships</span>
            </div>
            <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight mb-6">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600 text-glow">Nanna Aadarsh</span>.
            </h1>
            <p className="text-xl sm:text-2xl text-slate-400 max-w-2xl leading-relaxed mb-10">
              AI & Data Science student at CBIT with a focus on <strong className="text-slate-200 font-semibold">Python, ML, and Web Development.</strong> Building intelligent solutions for the modern web.
            </p>
            
            <div className="flex gap-4 sm:gap-6 items-center">
              {[
                { icon: Github, href: "https://github.com", label: "GitHub" },
                { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                { icon: Code2, href: "https://leetcode.com", label: "LeetCode" },
                { icon: Mail, href: "mailto:aadarshnanna08@gmail.com", label: "Email" }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href={social.href}
                  className="p-3 bg-slate-800/80 border border-slate-700 rounded-full text-slate-300 hover:text-blue-400 hover:border-blue-500/50 hover:bg-slate-800 transition-all shadow-lg hover:shadow-blue-500/20"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  <social.icon className="w-6 h-6" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </header>

        {/* Education Milestone */}
        <Section id="education" delay={0.2}>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-8 sm:w-16 h-px bg-blue-500/50" />
            <h2 className="text-3xl font-bold tracking-tight">Academic Journey</h2>
          </div>
          <div className="glass-panel p-8 sm:p-10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-[64px] transition-opacity duration-500 group-hover:bg-blue-500/10" />
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <BookOpen className="w-6 h-6 text-blue-500" />
                  <h3 className="text-2xl font-bold text-white">Chaitanya Bharathi Institute of Technology (CBIT)</h3>
                </div>
                <p className="text-lg text-slate-300">B.E. in AI & Data Science <span className="text-slate-500 ml-1">(Class of 2028)</span></p>
              </div>
              <div className="bg-slate-900 border border-slate-700/50 px-6 py-4 rounded-xl flex flex-col items-center shadow-inner group-hover:border-blue-500/30 transition-colors">
                <span className="text-slate-400 text-sm font-medium mb-1 uppercase tracking-wider">Current CGPA</span>
                <span className="text-4xl font-extrabold text-blue-400">9.37<span className="text-xl text-slate-500">/10</span></span>
              </div>
            </div>
          </div>
        </Section>

        {/* Interactive Skill Chips */}
        <Section id="skills" delay={0.1}>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-8 sm:w-16 h-px bg-blue-500/50" />
            <h2 className="text-3xl font-bold tracking-tight">Technical Arsenal</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(skills).map(([category, items], idx) => (
              <div key={category} className="glass-panel p-6 flex flex-col hover:-translate-y-1 transition-transform duration-300">
                <h4 className="text-slate-400 font-semibold mb-4 text-sm uppercase tracking-wider">{category}</h4>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {items.map(skill => (
                    <span key={skill} className="bg-slate-900 border border-slate-700 px-3 py-1.5 rounded-md text-sm font-medium text-slate-200 hover:border-blue-500/50 hover:text-blue-400 transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Project Showcases */}
        <Section id="projects" delay={0.1}>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-8 sm:w-16 h-px bg-blue-500/50" />
            <h2 className="text-3xl font-bold tracking-tight">Featured Work</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ProjectCard 
              title="Planetary Defense ML"
              tagline="Data-Driven Classification of Hazardous Asteroids"
              description="Developed a machine learning model to classify potentially hazardous asteroids by analyzing velocity and orbital parameters. The pipeline utilizes Python-based data processing to derive actionable insights from complex astronomical datasets."
              tech={["Python", "Machine Learning", "Data Analysis"]}
              githubLink="https://github.com"
            />
            <ProjectCard 
              title="Healthcare Analytics"
              tagline="Hospital Readmission Dashboard"
              description="Collaborated with a cross-functional team to build a comprehensive dashboard for tracking hospital readmission rates. Leveraged Power BI to visualize patient trend analysis, enabling data-informed administrative decisions."
              tech={["Power BI", "Data Visualization", "Analytics"]}
              githubLink="https://github.com"
            />
          </div>
        </Section>

        {/* Certifications */}
        <Section id="achievements" delay={0.1}>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-8 sm:w-16 h-px bg-blue-500/50" />
            <h2 className="text-3xl font-bold tracking-tight">Achievements & Certifications</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: "Oracle Cloud Infrastructure 2025", subtitle: "Certified AI Foundations Associate", highlight: true },
              { title: "NPTEL Certification", subtitle: "Python using DSA", highlight: false }
            ].map((cert, idx) => (
              <div key={idx} className={`glass-panel p-6 sm:p-8 flex items-start gap-4 transition-all duration-300 ${cert.highlight ? 'border-blue-500/30 hover:border-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.1)]' : 'hover-lift'}`}>
                <div className={`p-3 rounded-xl ${cert.highlight ? 'bg-blue-500/10 text-blue-400' : 'bg-slate-800 text-slate-400'}`}>
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-1">{cert.title}</h4>
                  <p className="text-slate-400">{cert.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Footer */}
        <footer className="py-12 mt-12 border-t border-slate-800 text-center">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Nanna Aadarsh. Designed & Built with <span className="text-blue-500">React</span> and <span className="text-blue-500">Tailwind</span>.
          </p>
        </footer>

      </div>

      {/* Back to top button */}
      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 p-3 bg-blue-600/90 hover:bg-blue-500 text-white rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all backdrop-blur-md border border-blue-400 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A] focus-visible:ring-blue-400"
          aria-label="Back to top"
        >
          <ChevronUp className="w-6 h-6" />
        </motion.button>
      )}

    </div>
  );
}

export default App;
