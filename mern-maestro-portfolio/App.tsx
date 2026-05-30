import { motion } from "motion/react";
import { Github, Linkedin, Mail, ArrowRight, ExternalLink, Code2, Layers, Cpu, Globe, MessageSquare, Terminal, Briefcase } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";

// --- Components ---

const FiverrIcon = ({ size = 20, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 512 512" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M68 158.8H31.1V191.1H68V352h67.3V191.1h41.4v-32.3h-41.4V128c0-26.6 6.3-39.7 34.2-39.7 13.5 0 19.8 1.8 19.8 1.8V50.6S171.1 48 153.1 48c-52.2 0-85.1 27.9-85.1 81.1v29.7zM286.7 186.2c0-22.1-17.9-40.1-40-40.1-22.1 0-40.1 18-40.1 40.1s18 40 40.1 40 40-17.9 40-40zm-6.6 47.9h-66.8v117.9h66.8V234.1z" transform="translate(80, 50)"/>
  </svg>
);

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 bg-dark-bg/50 backdrop-blur-md border-b border-white/[0.05]"
    >
      <div className="text-xl font-display font-bold flex items-center gap-2">
        <div className="w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center text-black">
          <Terminal size={18} />
        </div>
        <span>alee-<span className="text-brand-primary">dev</span></span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest font-medium opacity-70">
        <a href="#about" className="hover:text-brand-primary transition-colors">About</a>
        <a href="#skills" className="hover:text-brand-primary transition-colors">Skills</a>
        <a href="#reviews" className="hover:text-brand-primary transition-colors">Reviews</a>
        <a href="#contact" className="hover:text-brand-primary transition-colors">Contact</a>
      </div>
      <div className="flex items-center gap-4">
        <a href="https://github.com/Mr-alee-78" target="_blank" rel="noopener noreferrer" className="p-2 border border-white/10 rounded-full hover:bg-white/5 transition-colors">
          <Github size={20} />
        </a>
        <a href="https://www.linkedin.com/in/mr%DB%94-alee-9479bb362/" target="_blank" rel="noopener noreferrer" className="p-2 border border-white/10 rounded-full hover:bg-white/5 transition-colors">
          <Linkedin size={20} />
        </a>
        <a href="https://www.fiverr.com/alee_78" target="_blank" rel="noopener noreferrer" className="p-2 border border-white/10 rounded-full hover:bg-white/5 transition-colors group">
          <FiverrIcon size={20} className="group-hover:text-brand-primary" />
        </a>
      </div>
    </motion.nav>
  );
};

const Hero = () => {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState(0);
  const phrases = ["MERN Stack Dev", "Frontend Developer", "Backend Manager", "Innovation", "Data Analytics", "Modern Stack"];
  
  useEffect(() => {
    let currentPhrase = phrases[phase % phrases.length];
    let i = 0;
    let isDeleting = false;
    
    const timer = setInterval(() => {
      const fullText = currentPhrase;
      
      if (!isDeleting) {
        setText(fullText.slice(0, i));
        i++;
        if (i > fullText.length) {
          isDeleting = true;
          clearInterval(timer);
          setTimeout(() => {
            const deleteTimer = setInterval(() => {
              setText(fullText.slice(0, i));
              i--;
              if (i < 0) {
                clearInterval(deleteTimer);
                setPhase(prev => prev + 1);
              }
            }, 50);
          }, 2000); // Wait before deleting
        }
      }
    }, 100);
    
    return () => clearInterval(timer);
  }, [phase]);

  return (
    <>
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-20 px-8 overflow-hidden">
        {/* Background Orbs */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-primary/10 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-secondary/10 rounded-full blur-[120px] -z-10" />

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest text-brand-primary mb-6">
            MUHAMMAD ALI | MERN STACK DEVELOPER
          </span>
          <h1 className="text-6xl md:text-8xl font-display font-bold leading-tight mb-8 min-h-[1.2em]">
            <span className="text-gradient uppercase">{text}</span>
            <motion.span 
              animate={{ opacity: [1, 0] }} 
              transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
              className="inline-block w-2 md:w-4 h-12 md:h-20 bg-brand-primary ml-2 align-middle"
            />
          </h1>
          <p className="text-xl md:text-24px opacity-60 font-light mb-12 max-w-2xl mx-auto leading-relaxed">
            Crafting exceptional digital experiences with modern technologies. 
            Passionate about clean code, innovative solutions, and bringing ideas to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="px-8 py-4 bg-brand-primary text-black font-bold rounded-lg hover:scale-105 transition-transform flex items-center justify-center gap-2">
              Contact Me <Mail size={20} />
            </a>
          </div>
          
          <div className="mt-12 flex flex-col items-center gap-2 opacity-40">
             <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll to explore</span>
             <motion.div 
               animate={{ y: [0, 8, 0] }} 
               transition={{ duration: 2, repeat: Infinity }}
               className="w-5 h-8 border-2 border-white rounded-full flex justify-center p-1"
             >
               <div className="w-1 bg-brand-primary rounded-full h-2" />
             </motion.div>
          </div>
        </motion.div>
      </section>
      
      {/* Marquee Banner */}
      <div className="bg-dark-surface/30 text-brand-primary py-6 -rotate-1 origin-center scale-105 overflow-hidden z-20 border-y border-white/5 mt-14">
        <div className="marquee-container font-display font-black text-4xl md:text-5xl whitespace-nowrap opacity-80">
          <div className="marquee-content gap-20">
            <span>MERN STACK DEV</span>
            <span className="opacity-20 text-brand-secondary">✦</span>
            <span>REACT SPECIALIST</span>
            <span className="opacity-20 text-brand-secondary">✦</span>
            <span>BACKEND MANAGER</span>
            <span className="opacity-20 text-brand-secondary">✦</span>
            <span>INNOVATION</span>
            <span className="opacity-20 text-brand-secondary">✦</span>
            <span>DATA ANALYTICS</span>
            <span className="opacity-20 text-brand-secondary">✦</span>
            <span>MODERN STACK</span>
            <span className="opacity-20 text-brand-secondary">✦</span>
          </div>
          <div className="marquee-content gap-20" aria-hidden="true">
            <span>MERN STACK DEV</span>
            <span className="opacity-20 text-brand-secondary">✦</span>
            <span>REACT SPECIALIST</span>
            <span className="opacity-20 text-brand-secondary">✦</span>
            <span>BACKEND MANAGER</span>
            <span className="opacity-20 text-brand-secondary">✦</span>
            <span>INNOVATION</span>
            <span className="opacity-20 text-brand-secondary">✦</span>
            <span>DATA ANALYTICS</span>
            <span className="opacity-20 text-brand-secondary">✦</span>
            <span>MODERN STACK</span>
            <span className="opacity-20 text-brand-secondary">✦</span>
          </div>
        </div>
      </div>
    </>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 px-8 max-w-7xl mx-auto scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-square rounded-3xl overflow-hidden bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center relative p-6">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute inset-2 z-0"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <circle 
                  cx="50" cy="50" r="48" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="0.5" 
                  strokeDasharray="2 12" 
                  className="text-brand-primary/40"
                />
              </svg>
            </motion.div>
            {/* PROFILE PICTURE SLOT */}
            <div className="relative z-10 w-full h-full flex items-center justify-center">
               <img 
                 src="input_file_1.png" 
                 alt="Muhammad Ali" 
                 className="w-full h-full object-cover object-top rounded-2xl grayscale hover:grayscale-0 transition-all duration-500 shadow-2xl"
               />
            </div>
          </div>
          {/* Stats Floating */}
          <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl border border-brand-primary/20">
            <p className="text-3xl font-display font-bold text-brand-primary tracking-tighter">3+</p>
            <p className="text-[10px] uppercase tracking-widest opacity-50">Years of Experience</p>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, x: 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
        >
          <h2 className="text-5xl font-display font-bold mb-8 italic">About Me</h2>
          <p className="text-lg opacity-70 leading-relaxed mb-6">
            I am a passionate Full-Stack Developer with a deep expertise in the MERN stack. My journey in tech is driven by a desire to solve complex problems and build products that offer seamless user experiences.
          </p>
          <p className="text-lg opacity-70 leading-relaxed mb-8">
            I specialize in building robust backends with Node.js and Express, and crafting interactive, performance-optimized frontends using React and modern CSS frameworks. My work with projects like TyreVibes demonstrates my ability to take a concept from ideation to a fully functional production environment.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <h4 className="font-bold text-brand-primary mb-1">Architecture</h4>
              <p className="text-xs opacity-50">Scalable & Maintainable</p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <h4 className="font-bold text-brand-secondary mb-1">Performance</h4>
              <p className="text-xs opacity-50">Optimized Execution</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skills = [
    { name: "MongoDB", icon: <Layers size={24} />, description: "NoSQL DB architecting and aggregation pipelines." },
    { name: "Express.js", icon: <Cpu size={24} />, description: "Robust REST API and Middleware development." },
    { name: "React", icon: <Globe size={24} />, description: "Modern UI/UX with Hooks, Context, and Performance." },
    { name: "Node.js", icon: <Terminal size={24} />, description: "Event-driven, non-blocking I/O server-side logic." },
  ];

  return (
    <section id="skills" className="py-24 px-8 bg-dark-surface/50 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 italic">Core Expertise</h2>
          <div className="h-1 w-20 bg-brand-primary" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-3xl border border-white/10 hover:border-brand-primary/30 transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-brand-primary/10 transition-colors">
                <span className="text-brand-primary">{skill.icon}</span>
              </div>
              <h3 className="text-2xl font-display font-bold mb-3">{skill.name}</h3>
              <p className="opacity-50 text-sm leading-relaxed">{skill.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 3000);
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 px-8 bg-dark-surface/50 scroll-mt-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-5xl font-display font-bold mb-8">Let's Build <span className="text-gradient">Together</span></h2>
          <p className="opacity-60 mb-12 text-lg">
            I'm currently seeking high-impact opportunities where I can leverage my MERN expertise to create value. Feel free to reach out via the form or social channels.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-brand-primary">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-xs uppercase opacity-40 font-bold tracking-widest leading-none">Email</p>
                <p className="text-lg">mr.alee11.11@gmail.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-green-500">
                <MessageSquare size={20} />
              </div>
              <div>
                <p className="text-xs uppercase opacity-40 font-bold tracking-widest leading-none">WhatsApp</p>
                <a href="https://wa.me/923439495320" target="_blank" rel="noopener noreferrer" className="text-lg hover:text-green-500 transition-colors">+92 343 9495320</a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-blue-400">
                <Linkedin size={20} />
              </div>
              <div>
                <p className="text-xs uppercase opacity-40 font-bold tracking-widest leading-none">LinkedIn</p>
                <a href="https://www.linkedin.com/in/mr%DB%94-alee-9479bb362/" target="_blank" rel="noopener noreferrer" className="text-lg hover:text-blue-400 transition-colors">Professional Profile</a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-brand-primary">
                <FiverrIcon size={20} />
              </div>
              <div>
                <p className="text-xs uppercase opacity-40 font-bold tracking-widest leading-none">Fiverr</p>
                <a href="https://www.fiverr.com/alee_78" target="_blank" rel="noopener noreferrer" className="text-lg hover:text-brand-primary transition-colors">Hire me on Fiverr</a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form UI */}
        <div className="glass rounded-3xl border border-white/10 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs uppercase tracking-widest opacity-50 mb-2 font-bold">Full Name</label>
              <input 
                required
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Ex. John Doe"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-primary transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest opacity-50 mb-2 font-bold">Email Address</label>
              <input 
                required
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="john@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-primary transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest opacity-50 mb-2 font-bold">Message</label>
              <textarea 
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                placeholder="How can I help you?"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-primary transition-colors resize-none"
              />
            </div>
            <button 
              disabled={status === "sending"}
              type="submit"
              className={`w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                status === "success" ? "bg-green-500 text-white" : "bg-brand-primary text-black hover:scale-[1.02]"
              }`}
            >
              {status === "sending" ? "Sending..." : status === "success" ? "Message Sent!" : "Send Message"}
              {status === "idle" && <ArrowRight size={20} />}
            </button>
            {status === "error" && <p className="text-red-500 text-xs text-center">Something went wrong. Please try again.</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5 text-center">
      <p className="text-sm opacity-40">© 2026 MERN MASTER PORTFOLIO. MADE WITH MOTION & MAGIC.</p>
    </footer>
  );
};

// --- Main App ---

const Testimonials = () => {
  const reviews = [
    {
      user: "ss6896",
      country: "Saudi Arabia",
      flag: "🇸🇦",
      text: "Great job 👏",
      rating: 5,
      date: "3 weeks ago",
      service: "Full Stack Web Applications",
      badge: "Repeat Client"
    },
    {
      user: "dominick_roy",
      country: "United States",
      flag: "🇺🇸",
      text: "Professional On-time delivery, great quality, and clear communication. Highly recommended.",
      rating: 5,
      date: "4 months ago",
      service: "Full Stack Web Applications"
    },
    {
      user: "manu2s23",
      country: "United States",
      flag: "🇺🇸",
      text: "Great experience working with this seller. Very professional, quick to respond, and delivered exactly what I needed. Highly recommended!",
      rating: 5,
      date: "3 months ago",
      service: "Full Stack Web Applications"
    },
    {
      user: "kirosldpro",
      country: "United Kingdom",
      flag: "🇬🇧",
      text: "Absolute perfection! The quality and speed were flawless. Hands down the best seller I’ve worked with!",
      rating: 5,
      date: "3 months ago",
      service: "Full Stack Web Applications"
    },
    {
      user: "hkn_961",
      country: "Canada",
      flag: "🇨🇦",
      text: "Muhammad showed a clear understanding to my request since the beginning. He is very professional, polite and experienced. I will definitely work with him again and would advise everyone to work with him as a freelancer.",
      rating: 5,
      date: "2 months ago",
      service: "Data Analytics"
    }
  ];

  return (
    <section id="reviews" className="py-32 px-8 scroll-mt-24 bg-dark-bg/30">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">Client <span className="text-gradient">Testimonials</span></h2>
          <p className="opacity-50 max-w-xl mx-auto text-lg italic">"A reflection of my commitment to excellence and client satisfaction."</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass p-10 rounded-[2.5rem] border border-white/5 flex flex-col h-full hover:border-brand-primary/20 transition-all group"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold text-2xl border border-brand-primary/20 group-hover:bg-brand-primary group-hover:text-black transition-colors">
                    {r.user.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg leading-none mb-1.5">{r.user}</h4>
                    <p className="text-xs opacity-50 flex items-center gap-1.5 font-medium">
                      <span>{r.flag}</span> {r.country}
                    </p>
                  </div>
                </div>
                {r.badge && (
                  <span className="text-[9px] uppercase tracking-widest font-black py-1 px-2 rounded-md bg-white/10 border border-white/10 text-white flex items-center gap-1">
                    <ArrowRight size={8} /> {r.badge}
                  </span>
                )}
              </div>
              
              <div className="flex gap-1.5 mb-6 text-brand-primary">
                {[...Array(r.rating)].map((_, i) => (
                  <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                ))}
              </div>

              <p className="text-base opacity-70 italic leading-relaxed flex-1 mb-8">"{r.text}"</p>
              
              <div className="pt-8 border-t border-white/5 mt-auto flex items-center justify-between">
                <div className="text-[11px] uppercase tracking-[0.2em] font-black text-brand-primary/80">{r.service}</div>
                <div className="text-[10px] opacity-30 font-mono font-medium italic">{r.date}</div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
           <a 
             href="https://www.fiverr.com/alee_78" 
             target="_blank" 
             rel="noopener noreferrer" 
             className="inline-flex items-center gap-3 px-10 py-4 rounded-full border-2 border-white/5 hover:bg-white/5 hover:border-brand-primary/50 transition-all text-sm font-black uppercase tracking-widest"
           >
             <FiverrIcon size={20} /> Worldwide Fiverr Reviews
           </a>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="min-h-screen text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
