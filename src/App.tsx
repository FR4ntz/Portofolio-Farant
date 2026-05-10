/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useSpring, useTransform } from 'motion/react';
import { 
  Camera, 
  Video, 
  Layout, 
  Users, 
  Mail, 
  Github, 
  Instagram, 
  ArrowRight,
  Code2,
  Palette,
  ExternalLink,
  ChevronRight,
  Play,
  Pause,
  Maximize
} from 'lucide-react';

// --- Types ---
interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
}

interface Experience {
  id: string;
  role: string;
  organization: string;
  year: string;
  description: string;
}

// --- Data ---
const assetBaseUrl = import.meta.env.BASE_URL;
const profileImage = `${assetBaseUrl}img/Foto Profil.jpeg`; // Placeholder: Replace with your actual photo
const featuredVideo = new URL('img/video-1.mp4', import.meta.env.BASE_URL).toString(); // Replace with your MAKRAB 2025 Video URL

const PROJECTS: Project[] = [
  {
    id: 'gidhub-tshirt',
    title: 'GIDHUB 2025 Crew T-Shirt',
    category: 'Graphic Design',
    description: 'Developed the official streetwear concept for GIDHUB 2025, featuring "Unlocking the Future with Technology" typography and character illustrations that represent the synergy between humanity and digital progress.',
    image: `${assetBaseUrl}img/Foto Baju Gidhub.jpeg`,
    tags: ['Merchandise', 'Illustrator', 'Event Identity']
  },
  {
    id: 'makrab-feeds',
    title: 'MAKRAB 2025 Instagram Feeds',
    category: 'Social Media Design',
    description: 'Designed a cohesive "Growing Beyond the Beta" visual grid for the Information Systems (SIF) gathering. Utilized glassmorphism and deep blue aesthetics to create a professional yet welcoming community atmosphere.',
    image: `${assetBaseUrl}img/FEEDS.png`,
    tags: ['Social Media', 'Glassmorphism', 'Branding']
  },
  {
    id: 'live-documentation',
    title: 'Live Event Documentation',
    category: 'Photography & Video',
    description: 'Professional live video recording and sacred documentation for Church services and community events. Focused on cinematic composition and high-emotional value storytelling.',
    image: `${assetBaseUrl}img/dokumentasi.jpeg`,
    tags: ['Live Video', 'Cinematography', 'Photography']
  }
];

const SKILLS = [
  { 
    name: 'Multimedia', 
    icon: <Camera className="w-5 h-5" />,
    items: ['Cinematography', 'Event Photography', 'Color Grading'] 
  },
  { 
    name: 'Visual Design', 
    icon: <Palette className="w-5 h-5" />,
    items: ['Vector Illustration', 'Brand Identity', 'Social Media Graphics'] 
  },
  { 
    name: 'Web Dev', 
    icon: <Code2 className="w-5 h-5" />,
    items: ['React.js', 'Typescript', 'Tailwind CSS'] 
  },
  { 
    name: 'Leadership', 
    icon: <Users className="w-5 h-5" />,
    items: ['Asset Management', 'Team Coordination', 'Event Organizing'] 
  }
];

const EXPERIENCES: Experience[] = [
  {
    id: 'exp1',
    role: 'Panitia GIDHUB (Live Video & Doc)',
    organization: 'GIDHUB 2025',
    year: '2025',
    description: 'Responsible for live video coverage and documentation of the entire event series, ensuring every high-tech moment was captured professionally.'
  },
  {
    id: 'exp2',
    role: 'Panitia MAKRAB (Asset Manager)',
    organization: 'MAKRAB 2025 SIF',
    year: '2025',
    description: 'Managed all photo and video assets during the event and worked closely with the team to ensure aesthetic excellence in all publications.'
  },
  {
    id: 'exp3',
    role: 'Multimedia Specialist',
    organization: 'Various Church Events',
    year: '2023 - Present',
    description: 'Executing high-quality photography and videography for spiritual gatherings and community storytelling.'
  }
];

// --- Components ---

function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setIsScrolled(latest > 50);
  });

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.nav 
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-12 flex justify-between items-center transition-colors duration-300 ${
        isScrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
      } text-white`}
    >
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="font-bold text-xl tracking-tighter cursor-pointer"
        onClick={scrollToTop}
      >
        FARANT.
      </motion.div>
      <div className="hidden md:flex gap-8 text-[10px] font-bold uppercase tracking-[0.3em]">
        <motion.a
          href="#top"
          onClick={scrollToTop}
          whileHover={{ y: -2, color: '#A3E635' }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
          className="hover:text-lime-400 transition-colors"
        >
          Portfolio
        </motion.a>
        {['Skills', 'Experience', 'Contact'].map((item) => (
          <motion.a
            key={item}
            href={`#${item.toLowerCase()}`}
            whileHover={{ y: -2, color: '#A3E635' }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            className="hover:text-lime-400 transition-colors"
          >
            {item}
          </motion.a>
        ))}
      </div>
      <div className="md:hidden">
        <div className="w-6 h-[2px] bg-white mb-1.5" />
        <div className="w-6 h-[2px] bg-white" />
      </div>
    </motion.nav>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 pt-32 pb-20 bg-[#050505] text-white overflow-hidden relative">
      {/* Decorative Background Elements */}
      <motion.div 
        style={{ y: y1, opacity }}
        className="absolute top-[20%] left-[-5%] w-[40vw] h-[40vw] bg-lime-400/5 rounded-full blur-[120px] pointer-events-none" 
      />
      <motion.div 
        style={{ y: y2, opacity }}
        className="absolute bottom-[10%] right-[-5%] w-[30vw] h-[30vw] bg-zinc-800/20 rounded-full blur-[100px] pointer-events-none" 
      />

      <div className="absolute top-20 right-[-10%] opacity-[0.02] pointer-events-none select-none">
        <motion.h2 
          animate={{ x: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="text-[25vw] font-black leading-none tracking-tighter uppercase whitespace-nowrap text-zinc-800"
        >
          MARCHELINO
        </motion.h2>
      </div>
      
      <div className="grid lg:grid-cols-12 gap-12 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-8"
        >
          <div className="mb-6 flex items-center gap-2">
            <div className="h-[2px] w-12 bg-lime-400 opacity-80" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-lime-400">Sistem Informasi • Multimedia Specialist</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-[7.5rem] font-black leading-[0.85] tracking-tighter uppercase mb-12 italic">
            <motion.span
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              FARANT
            </motion.span> <br />
            <motion.span
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lime-400"
            >
              MARCHELINO,
            </motion.span> <br />
            <span className="italic normal-case tracking-normal text-zinc-400 text-2xl md:text-5xl block mt-4 font-light">
              Crafting Digital Experiences & <br className="hidden md:block" /> Visual Documentation.
            </span>
          </h1>
          
          <div className="flex flex-wrap gap-4">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#work" 
              className="flex items-center gap-2 bg-lime-400 text-black px-8 py-4 text-sm font-bold uppercase tracking-wider rounded-full shadow-[0_0_20px_rgba(163,230,53,0.3)]"
            >
              Explore Work <ArrowRight size={16} />
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.05, backgroundColor: "white", color: "black" }}
              whileTap={{ scale: 0.95 }}
              href="#contact" 
              className="flex items-center gap-2 border-2 border-zinc-700 px-8 py-4 text-sm font-bold uppercase tracking-wider transition-all rounded-full"
            >
              Get In Touch
            </motion.a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="lg:col-span-4 hidden lg:block"
        >
          <div className="relative group">
            <div 
              className="absolute -inset-4 border border-lime-400/20 rounded-[3rem] group-hover:scale-105 transition-transform duration-500" 
            />
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="relative aspect-[3/4] rounded-[2.5rem] overflow-hidden bg-zinc-900 border border-zinc-800 shadow-2xl"
            >
              <img 
                src={profileImage} 
                alt="Farant Marchelino" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 active:scale-110"
              />
              <div className="absolute bottom-6 right-6 bg-lime-400 text-black px-4 py-2 rounded-full font-black text-[10px] uppercase tracking-widest flex items-center gap-2 shadow-2xl">
                <div className="w-2 h-2 bg-black rounded-full animate-pulse" />
                Active for 2025
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
      
      <div className="flex flex-col md:flex-row justify-between items-end mt-20 md:mt-0">
        <div className="md:absolute md:bottom-12 md:left-12">
          <div className="flex gap-12 text-[10px] font-mono uppercase tracking-widest text-zinc-500">
            <div>/ Photographer</div>
            <div>/ Videographer</div>
            <div>/ Designer</div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group bg-[#141414] border border-zinc-800 rounded-3xl p-6 flex flex-col justify-between"
    >
      <div>
        <div className="relative overflow-hidden aspect-[4/3] bg-zinc-900 mb-6 rounded-2xl">
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="bg-lime-400 p-4 rounded-full text-black transform translate-y-4 group-hover:translate-y-0 transition-transform">
              <ExternalLink size={24} />
            </div>
          </div>
        </div>
        
        <div className="mb-2 flex items-center gap-2">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] px-2 py-1 bg-zinc-800 text-lime-400 rounded">
            {project.category}
          </span>
        </div>
        
        <h3 className="text-2xl font-black italic tracking-tighter mb-2 uppercase text-white">{project.title}</h3>
        <p className="text-zinc-500 text-sm mb-4 leading-relaxed">
          {project.description}
        </p>
      </div>
      
      <div className="flex gap-2 flex-wrap">
        {project.tags.map(tag => (
          <span key={tag} className="text-[11px] font-medium text-zinc-400 border border-zinc-700 px-2 py-1 rounded-full">
            #{tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function ExperienceSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(err => console.error("Error playing video:", err));
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleFullscreen = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const video = videoRef.current;
    if (!video) return;

    try {
      if (video.requestFullscreen) {
        video.requestFullscreen();
      } else if ((video as any).webkitRequestFullscreen) {
        (video as any).webkitRequestFullscreen();
      } else if ((video as any).msRequestFullscreen) {
        (video as any).msRequestFullscreen();
      }
    } catch (err) {
      console.error("Fullscreen error:", err);
    }
  };

  return (
    <section id="experience" className="py-32 px-6 md:px-12 bg-[#0A0A0A] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-24">
        {/* Centered Video Section */}
        <div className="flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onClick={togglePlay}
            className="w-full lg:w-[80%] relative group aspect-video rounded-[3rem] overflow-hidden bg-zinc-900 border border-zinc-800 shadow-[0_0_50px_rgba(163,230,53,0.1)] transition-all duration-500 hover:shadow-lime-400/20 cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 pointer-events-none" />
            
            <video 
              ref={videoRef}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 active:scale-[1.02]"
              autoPlay 
              muted 
              loop 
              playsInline
              poster="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80"
            >
              <source src={featuredVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Center Controls */}
            <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 z-20 ${isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100 bg-black/40'}`}>
              <motion.div 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-20 h-20 bg-lime-400 rounded-full flex items-center justify-center text-black shadow-2xl"
              >
                {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" />}
              </motion.div>
            </div>

            {/* Bottom Right Fullscreen Toggle */}
            <div className="absolute bottom-8 right-8 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <motion.button
                onClick={handleFullscreen}
                whileHover={{ scale: 1.1, backgroundColor: '#A3E635', color: '#000' }}
                whileTap={{ scale: 0.9 }}
                className="p-4 bg-zinc-900/80 backdrop-blur-md rounded-2xl text-white border border-white/10"
              >
                <Maximize size={20} />
              </motion.button>
            </div>

            <div className="absolute bottom-8 left-8 lg:bottom-12 lg:left-12 z-20">
              <h4 className="text-white font-black uppercase text-2xl lg:text-4xl italic tracking-tighter leading-none mb-3">MAKRAB 2025</h4>
              <p className="text-lime-400 text-xs lg:text-sm uppercase font-bold tracking-[0.4em]">Official Aftermovie</p>
            </div>
          </motion.div>

          <div className="mt-12 flex flex-col items-center gap-6 text-center">
            <div className="flex -space-x-3">
              {['🎬', '📸', '✨', '🎥'].map((emoji, i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-black bg-zinc-800 flex items-center justify-center text-sm shadow-xl">
                  {emoji}
                </div>
              ))}
            </div>
            <p className="text-zinc-500 text-sm lg:text-base leading-relaxed max-w-lg font-light">
              High-emotional value storytelling and cinematic documentation.
            </p>
          </div>
        </div>
        
        {/* Experience List Section */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 border-t border-zinc-900 pt-24">
          <div className="lg:sticky lg:top-32 h-fit">
            <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-8 leading-none">
              The <span className="text-lime-400">Journey.</span>
            </h2>
            <p className="text-zinc-500 text-lg leading-relaxed font-light">
              Collaborating with diverse teams to translate concepts into impactful visual reality.
            </p>
          </div>

          <div className="flex flex-col gap-12">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div 
                key={exp.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="group border-b border-zinc-900 pb-12 last:border-0 relative"
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="text-2xl font-black uppercase tracking-tighter group-hover:text-lime-400 transition-colors">{exp.role}</h4>
                    </div>
                    <div className="text-zinc-500 font-bold uppercase text-xs flex items-center gap-2">
                      <span className="text-lime-400">@</span> {exp.organization}
                    </div>
                  </div>
                  <div className="text-[10px] font-mono bg-zinc-900/50 border border-zinc-800 px-4 py-2 text-zinc-500 rounded-full">
                    {exp.year}
                  </div>
                </div>
                <p className="text-zinc-500 text-sm leading-relaxed mb-6 font-light max-w-xl">
                  {exp.description}
                </p>
                <motion.div 
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-zinc-600 hover:text-lime-400 transition-colors cursor-pointer"
                >
                  Learn more <ArrowRight size={12} />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 bg-black text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-lime-400/20 rounded-full animate-pulse" />
      </div>
      
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-[8rem] font-black uppercase italic tracking-tighter mb-12 leading-[0.8]">
          LETS START <br /> A <span className="text-lime-400">PROJECT</span> TOGETHER.
        </h2>
        
        <div className="mb-24">
          <p className="text-zinc-500 mb-8 uppercase font-bold tracking-[0.4em] text-[10px]">
            Based in South Tangerang • Available for freelance 2025.
          </p>
          <div className="flex flex-col gap-8">
            <motion.a 
              whileHover={{ x: 20 }}
              href="mailto:farantmarchellino@gmail.com" 
              className="text-4xl md:text-6xl font-black italic uppercase text-zinc-300 hover:text-lime-400 transition-all flex items-center justify-center gap-4 group"
            >
              <Mail className="w-8 h-8 md:w-12 md:h-12 group-hover:rotate-12 transition-transform" />
              farantmarchellino@gmail.com
            </motion.a>
            <p className="text-zinc-500 font-mono text-xl">+62 819 9961 1759</p>
          </div>
        </div>
        
        <div className="grid grid-cols -2 md:grid-cols-4 gap-4 max-w-2xl mx-auto font-black uppercase tracking-widest text-[9px]">
          <a href="https://www.instagram.com/frant.me/" target="_blank" rel="noreferrer" className="flex flex-col items-center gap-3 p-8 border border-zinc-800 rounded-3xl hover:bg-lime-400 hover:text-black transition-all group">
            <Instagram size={24} className="group-hover:scale-125 transition-transform" /> 
            <span>Instagram</span>
          </a>
          <a href="https://github.com/FR4ntz" target="_blank" rel="noreferrer" className="flex flex-col items-center gap-3 p-8 border border-zinc-800 rounded-3xl hover:bg-lime-400 hover:text-black transition-all group">
            <Github size={24} className="group-hover:scale-125 transition-transform" /> 
            <span>GitHub</span>
          </a>
          <a href="https://www.youtube.com/@R4ntzOfficial" className="flex flex-col items-center gap-3 p-8 border border-zinc-800 rounded-3xl hover:bg-lime-400 hover:text-black transition-all group">
            <Video size={24} className="group-hover:scale-125 transition-transform" /> 
            <span>Youtube</span>
          </a>
          <a href="#" className="flex flex-col items-center gap-3 p-8 border border-zinc-800 rounded-3xl hover:bg-lime-400 hover:text-black transition-all group">
            <Camera size={24} className="group-hover:scale-125 transition-transform" /> 
            <span>Portfolio</span>
          </a>
        </div>
      </div>
      
      <footer className="mt-40 pt-12 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-8 text-[9px] font-mono uppercase tracking-[0.4em] text-zinc-600">
        <div className="flex flex-col gap-1 items-center md:items-start text-center md:text-left">
          <span className="font-black text-zinc-400">© 2026 Farant Marchelino</span>
          <span>Multimedia Specialist • Information Systems</span>
        </div>
        <div className="text-center">
          Villa Japos Indah, Jln. Angsa 4, Tangerang Selatan
        </div>
        <div className="flex gap-6">
          <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 bg-lime-400 rounded-full" /> React</span>
          <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 bg-lime-400 rounded-full" /> Framer</span>
          <span className="text-white opacity-20">[V2.0.25]</span>
        </div>
      </footer>
    </section>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="font-sans antialiased bg-[#050505] text-white selection:bg-lime-400 selection:text-black overflow-x-hidden">
      {/* Noise Texture Overlay */}
      <div className="fixed inset-0 z-[99] pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-lime-400 origin-left z-[60]"
        style={{ scaleX }}
      />
      <AnimatePresence>
        {loading && (
          <motion.div 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
          >
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-white flex flex-col items-center gap-2"
            >
              <span className="font-black text-5xl tracking-tighter italic">FARANT.</span>
              <span className="text-[10px] uppercase tracking-[0.5em] text-lime-400 font-bold opacity-80">Universitas Pembangunan Jaya</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />
      
      <main>
        <Hero />
        
        <section id="work" className="py-32 px-6 md:px-12 bg-[#0A0A0A]">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-4 w-4 bg-lime-400 rounded-full animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Featured Creations</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter">
                Selected <br /> <span className="text-zinc-800">Works.</span>
              </h2>
            </div>
            <div className="text-right text-xs font-mono text-zinc-500 hidden md:block">
              [{PROJECTS.length.toString().padStart(2, '0')} SELECTED PROJECTS]
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-white">
            {PROJECTS.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </div>
        </section>

        <section id="skills" className="py-32 px-6 md:px-12 bg-[#050505] border-y border-zinc-900">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-20 text-center">
              Skill <span className="text-lime-400">Toolkit.</span>
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
              {SKILLS.map((skill, idx) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-8 bg-[#0D0D0D] border border-zinc-800 rounded-[2rem] hover:border-lime-400/50 transition-colors group"
                >
                  <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center text-lime-400 mb-6 group-hover:bg-lime-400 group-hover:text-black transition-colors">
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-bold uppercase mb-4 tracking-tight">{skill.name}</h3>
                  <div className="space-y-2">
                    {skill.items.map(item => (
                      <div key={item} className="text-zinc-500 text-sm flex items-center gap-2">
                        <div className="w-1 h-1 bg-lime-400 rounded-full" />
                        {item}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <ExperienceSection />
        
        <section className="py-20 bg-lime-400 text-black overflow-hidden whitespace-nowrap border-y-8 border-black">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="flex gap-20 text-6xl md:text-8xl font-black uppercase italic tracking-tighter"
          >
            <span>Organizing</span>
            <span>Designing</span>
            <span>Capturing</span>
            <span>Storytelling</span>
            <span>Farant</span>
            <span>Organizing</span>
            <span>Designing</span>
          </motion.div>
        </section>

        <Contact />
      </main>
    </div>
  );
}
