import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { jsPDF } from 'jspdf';
import { 
  Menu, X, ArrowRight, Download, Mail, User, MessageCircle, 
  Cpu, Award, Target, Zap, Github, ExternalLink 
} from 'lucide-react';

// Type definitions
interface Project {
  id: number;
  title: string;
  shortDesc: string;
  image: string;
  tech: string[];
  description: string;
  challenge: string;
  outcome: string;
  github: string;
  demo?: string;
}



// Color palette constants
const COLORS = {
  white: '#FFFFFF',
  charcoal: '#1E2937',
  darkCharcoal: '#0F172A',
  electricBlue: '#00D4FF',
  lightBlue: '#67E8F9',
  muted: '#64748B',
};

// Sample Projects Data
const projects: Project[] = [
  {
    id: 1,
    title: "AI powered smart Energy Grid",
    shortDesc: "A working AI-powered web app that predicts energy consumption 24 hours ahead, with a live dashboard showing real vs predicted usage — trained on a real dataset.",
    image: "/images/project11.jpg",
    tech: ["Python","Core AI/ML","StreamLit","NumPy"],
    description: "A working AI-powered web app that predicts energy consumption 24 hours ahead, with a live dashboard showing real vs predicted usage — trained on a real dataset.",
    challenge: "Learning the fudamentals of AI/ML and data science and making use of the concepts learned to solve everyday problems",
    outcome: "Achieved 98% accuracy on real-time datasets",
    github: "https://github.com/mohammedayaan/ai-smart-grid",
  },
  {
    id: 2,
    title: "Self Balancing Robot",
    shortDesc: "A fun project to learn PID control.",
    image: "/images/project22.jpg",
    tech: ["Arduino", "", "Servo Motors", "Python"],
    description: "Engineered a fully functional robotic arm with 4 degrees of freedom capable of precise object manipulation. Integrated OpenCV for real-time object detection and coordinate calculation, allowing the arm to identify and pick colored objects autonomously.",
    challenge: "Calibrating servo motors and vision system for millimeter-level accuracy across different object sizes and positions.",
    outcome: "Successfully demonstrated the arm picking and sorting 50+ objects in a row with less than 2% error rate during live demo.",
    github: "https://github.com/mohammedayaan/robotic-arm",
    demo: "https://demo.mohammedayaan.dev/arm",
  },
  {
    id: 3,
    title: "AI-Powered Surveillance Drone",
    shortDesc: "A custom quadcopter with onboard AI for autonomous flight, object tracking, and obstacle avoidance.",
    image: "/images/project3.jpg",
    tech: ["ESP32", "TensorFlow Lite", "GPS", "IMU Sensors"],
    description: "Built a lightweight surveillance drone equipped with an AI model for real-time person and object detection. Features autonomous navigation with GPS waypoint following and dynamic obstacle avoidance using ultrasonic and camera inputs.",
    challenge: "Optimizing the TensorFlow Lite model to run efficiently on low-power embedded hardware while maintaining real-time performance.",
    outcome: "Successfully completed 45-minute autonomous patrols with live video feed and automatic anomaly detection alerts.",
    github: "https://github.com/mohammedayaan/ai-drone",
  },
  {
    id: 4,
    title: "All-Terrain Exploration Rover",
    shortDesc: "A rugged rover designed for remote terrain exploration with live telemetry and environmental sensors.",
    image: "/images/project4.jpg",
    tech: ["STM32", "LoRa Communication", "Soil Sensors", "3D Printing"],
    description: "Developed a highly durable exploration rover capable of traversing rough terrains. Equipped with environmental sensors to collect data on soil moisture, temperature, and air quality. Features long-range LoRa communication for real-time data streaming up to 1.5km.",
    challenge: "Creating a waterproof and dustproof chassis while maintaining optimal weight distribution for climbing inclines.",
    outcome: "The rover successfully navigated 200+ meters of uneven terrain during school science fair, collecting and transmitting accurate sensor data.",
    github: "https://github.com/mohammedayaan/exploration-rover",
  },
];

// Navigation Items
const navItems = [
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Contact Form State
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Smooth Scroll to Section
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition - bodyRect - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
    setIsMenuOpen(false);
  };

  // Active Section Detection
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Open Project Modal
  const openProject = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  // Close Project Modal
  const closeProject = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setSelectedProject(null);
      document.body.style.overflow = 'visible';
    }, 300);
  };

  
  // Handle Contact Form Input
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Functional Contact Form Submission (delivers via Formspree)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill out all fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/xdabglde", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Message from ${formData.name}`,
          _replyto: formData.email,
        }),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        setFormData({ name: '', email: '', message: '' });

        // Hide success message after 5 seconds
        setTimeout(() => {
          setSubmitSuccess(false);
        }, 5000);
      } else {
        throw new Error("Form submission failed");
      }
    } catch (error) {
      alert("Something went wrong. Please try emailing me directly at ayaanzackria16@gmail.com");
    } finally {
      setIsSubmitting(false);
    }
  };
// Download Resume Function - Opens the CV PDF file
  const downloadResume = () => {
    window.open('/ayaan-cv.pdf', '_blank');
  };
  
 /*  // Download Resume Function - Generates and downloads a professional PDF
  const downloadResume = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    
    // Header
    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.text("MOHAMMED AYAAN", pageWidth / 2, 22, { align: "center" });
    
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text("12th Grade Student | Robotics & AI Enthusiast", pageWidth / 2, 30, { align: "center" });
    
    // Contact line
    doc.setFontSize(10);
    doc.text("ayaanzackria16@gmail.com  |  Dubai, UAE  |  github.com/mohammedayaan", pageWidth / 2, 38, { align: "center" });
    
    // Divider
    doc.setDrawColor(0, 212, 255);
    doc.setLineWidth(0.5);
    doc.line(20, 45, pageWidth - 20, 45);
    
    let y = 55;
    
    // Education
    doc.setFontSize(13);
    doc.setFont("helvetica", "bold");
    doc.text("EDUCATION", 20, y);
    y += 7;
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.text("Lincoln High School — Class of 2027", 20, y);
    y += 6;
    doc.text("GPA: 4.0  |  AP Courses: Physics, Calculus, Computer Science", 20, y);
    y += 12;
    
    // Skills
    doc.setFontSize(13);
    doc.setFont("helvetica", "bold");
    doc.text("SKILLS", 20, y);
    y += 7;
    doc.setFontSize(10.5);
    doc.setFont("helvetica", "normal");
    const skills = [
      "Robotics & Embedded: Arduino, Raspberry Pi, STM32, ESP32, PID Control",
      "Programming: Python, C/C++, JavaScript, TypeScript",
      "AI & Computer Vision: TensorFlow, OpenCV, PyTorch",
      "Design & Fabrication: 3D Printing, Fusion 360, Circuit Design, Soldering"
    ];
    skills.forEach(skill => {
      doc.text("•  " + skill, 22, y);
      y += 6.5;
    });
    y += 6;
    
    // Projects
    doc.setFontSize(13);
    doc.setFont("helvetica", "bold");
    doc.text("FEATURED PROJECTS", 20, y);
    y += 7;
    doc.setFontSize(10.5);
    doc.setFont("helvetica", "normal");
    const projectsList = [
      "Autonomous Line-Following Robot — 2nd Place, State Robotics Competition 2024",
      "Precision 4-DOF Robotic Arm with OpenCV Object Detection",
      "AI-Powered Surveillance Quadcopter Drone with Real-time Tracking",
      "Rugged All-Terrain Exploration Rover with LoRa Telemetry"
    ];
    projectsList.forEach(proj => {
      doc.text("•  " + proj, 22, y);
      y += 6.5;
    });
    y += 6;
    
    // Achievements
    doc.setFontSize(13);
    doc.setFont("helvetica", "bold");
    doc.text("ACHIEVEMENTS & LEADERSHIP", 20, y);
    y += 7;
    doc.setFontSize(10.5);
    doc.setFont("helvetica", "normal");
    const achievements = [
      "First Place — Regional Robotics Challenge 2024",
      "STEM Outreach Volunteer & FIRST Robotics Mentor"
    ];
    achievements.forEach(ach => {
      doc.text("•  " + ach, 22, y);
      y += 6.5;
    });
    
    // Footer
    doc.setFontSize(9);
    doc.setTextColor(100);
    doc.text("References and full project documentation available upon request.", pageWidth / 2, 270, { align: "center" });
    
    // Save the PDF
    doc.save("Mohammed_Ayaan_Resume.pdf");
  }; */

  // Circuit SVG Accent Component
  const CircuitAccent: React.FC<{ className?: string }> = ({ className = "" }) => (
    <svg className={`absolute opacity-10 pointer-events-none ${className}`} viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 40 H80 V100 H160 V160" stroke={COLORS.electricBlue} strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M300 30 H250 V90 H180" stroke={COLORS.electricBlue} strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="80" cy="40" r="3" fill={COLORS.electricBlue} />
      <circle cx="160" cy="100" r="3" fill={COLORS.electricBlue} />
      <circle cx="250" cy="30" r="3" fill={COLORS.electricBlue} />
      <circle cx="180" cy="90" r="3" fill={COLORS.electricBlue} />
    </svg>
  );

  return (
    <div className="min-h-screen bg-white text-[#1E2937] font-sans overflow-x-hidden">
      {/* Fixed Top-Left Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo - Top Left */}
            <div 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-xl bg-[#1E2937] flex items-center justify-center">
                <Cpu className="w-5 h-5 text-[#00D4FF]" />
              </div>
              <div>
                <div className="font-semibold text-xl tracking-[-0.5px]">Mohammed Ayaan</div>
              </div>
            </div>

            {/* Desktop Navigation - Top Left Aligned */}
            <div className="hidden md:flex items-center gap-10 text-sm font-medium">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`transition-all duration-200 hover:text-[#00D4FF] relative ${
                    activeSection === item.id ? 'text-[#00D4FF]' : 'text-[#1E2937]'
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.div 
                      layoutId="activeNav" 
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#00D4FF]" 
                    />
                  )}
                </button>
              ))}
              <button
                onClick={downloadResume}
                className="flex items-center gap-2 px-6 py-2.5 bg-[#1E2937] text-white rounded-full text-sm font-medium hover:bg-[#0F172A] transition-all active:scale-[0.985]"
              >
                <Download className="w-4 h-4" /> Resume
              </button>
              <a
                href="https://github.com/ayaanzackria16-techie"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-2.5 bg-[#1E2937] text-white rounded-full text-sm font-medium hover:bg-[#0F172A] transition-all active:scale-[0.985]"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="md:hidden p-2"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }} 
              animate={{ opacity: 1, height: 'auto' }} 
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t bg-white px-6 py-6 flex flex-col gap-4 text-sm"
            >
              {navItems.map((item) => (
                <button 
                  key={item.id} 
                  onClick={() => scrollToSection(item.id)} 
                  className="py-3 text-left hover:text-[#00D4FF] transition-colors border-b border-[#E2E8F0] last:border-0"
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={downloadResume} 
                className="mt-2 flex items-center justify-center gap-2 py-3 bg-[#1E2937] text-white rounded-full font-medium"
              >
                <Download className="w-4 h-4" /> Download Resume
              </button>
              <a 
                href="https://github.com/mohammedayaan" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 bg-[#1E2937] text-white rounded-full font-medium hover:bg-[#0F172A]"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO SECTION - Robotics Inspired */}
      <section id="hero" className="pt-20 min-h-[100dvh] flex items-center relative bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6 pt-10 pb-20 grid md:grid-cols-12 gap-12 items-center relative z-10">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00D4FF]/10 text-[#00D4FF] text-sm font-medium mb-6 tracking-[1px]">
              <Zap className="w-4 h-4" /> CLASS OF 2027
            </div>
            
            <h1 className="text-7xl md:text-8xl font-semibold tracking-[-3.5px] leading-[0.92] mb-6 text-[#0F172A]">
              MOHAMMED<br />AYAAN
            </h1>
            
            <p className="max-w-md text-2xl md:text-3xl text-[#1E2937] tracking-[-0.6px] mb-8 font-light">
              12th Grade Student.<br />Passionate Problem Solver.
            </p>

            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => scrollToSection('projects')}
                className="group flex items-center gap-3 px-9 py-4 bg-[#1E2937] text-white rounded-2xl text-base font-medium hover:bg-[#0F172A] active:scale-[0.985] transition-all"
              >
                Explore My Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="group flex items-center gap-3 px-9 py-4 border border-[#1E2937] hover:bg-[#1E2937] hover:text-white rounded-2xl text-base font-medium transition-all active:scale-[0.985]"
              >
                Get In Touch
              </button>
            </div>

            <div className="mt-12"></div>
          </div>

          {/* Hero Arduino Board Image with Circuit Accent */}
          <div className="md:col-span-5 relative mt-10 md:mt-0">
            <div className="relative aspect-[3/3.6] rounded-3xl overflow-hidden border border-[#E2E8F0] shadow-2xl">
              <img 
                src="/images/arduino-board.jpg" 
                alt="Arduino Uno Board - Robotics Project" 
                className="object-cover w-full h-full" 
              />
              {/* Electric Blue Overlay Accent */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#00D4FF]/5 via-transparent to-[#0F172A]/30" />
            </div>
            <CircuitAccent className="bottom-6 -left-8 w-36 rotate-[-12deg]" />
          </div>
        </div>
        
        {/* Subtle Bottom Scroll Indicator */}
        <div onClick={() => scrollToSection('about')} className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center text-xs tracking-[2px] text-[#64748B] cursor-pointer hover:text-[#00D4FF] transition">
          SCROLL TO EXPLORE <ArrowRight className="w-3 h-3 rotate-90 mt-1" />
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-24 border-t border-[#E2E8F0]">
        <div className="grid md:grid-cols-12 gap-x-14 items-start">
          <div className="md:col-span-5 mb-12 md:mb-0">
            <div className="sticky top-24">
              <div className="uppercase text-xs tracking-[3px] text-[#00D4FF] font-medium mb-4">CHAPTER 01 — THE BEGINNING</div>
              <h2 className="text-6xl font-semibold tracking-[-2.2px] leading-none text-[#0F172A]">About Me</h2>
              <div className="mt-8 pr-2 text-[#475569] text-[15px] leading-relaxed">
                I am a driven 12th-grade student with a deep passion for AI,robotics, electronics, and jsut about everything technical. 
                My fascination with technology started when I assembled my Arduino line following robot in 8th grade.I realized that the more I learnt,the more 
                interested I became,in taking things a step further.
                Welcome to my space where I share my humble attempts of learning new technologies.

              </div>
            </div>
          </div>

          <div className="md:col-span-7 space-y-10 text-[15px] leading-relaxed text-[#334155]">
            <p>
              Over the past years, I've tried to learn and understand various technologies. 
              I believe  AI and engineering  have the power to transform industries and solve real-world problems. My goal is to pursue a degree in Electrical Engineering and Robotics.
            </p>

            <div>
              <div className="font-semibold text-[#0F172A] mb-4 flex items-center gap-2 tracking-tight">
                <Cpu className="w-4 h-4 text-[#00D4FF]" /> MY CURRENT INTERESTS
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { icon: <Target />, label: "Precision Control Systems" },
                  { icon: <Zap />, label: "Autonomous Navigation" },
                  { icon: <Award />, label: "Embedded AI Integration" }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-start border border-[#E2E8F0] bg-[#F8FAFC] p-5 rounded-2xl">
                    <div className="text-[#00D4FF] mt-0.5">{item.icon}</div>
                    <div className="text-sm leading-tight">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <div className="text-sm uppercase tracking-widest text-[#64748B] mb-4">TECHNICAL TOOLKIT</div>
              <div className="flex flex-wrap gap-2">
                {["Arduino", "Raspberry Pi", "Python","Machine Learing", "PID Control"].map((skill, idx) => (
                  <div key={idx} className="px-5 py-1.5 bg-[#1E2937] text-white text-xs tracking-wider font-medium rounded-full">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="bg-[#F8FAFC] py-24 border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <div className="uppercase text-xs tracking-[3px] text-[#00D4FF] font-medium mb-3">CHAPTER 02 — BUILT TO INSPIRE</div>
              <h2 className="text-6xl font-semibold tracking-[-2.6px] text-[#0F172A]">Featured Projects</h2>
            </div>
            <div className="hidden md:block text-sm text-[#64748B]">Click any project to explore details</div>
          </div>

          {/* Projects Grid - Clean & Minimal */}
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <motion.div 
                key={project.id}
                whileHover={{ y: -4 }}
                onClick={() => openProject(project)}
                className="group bg-white border border-[#E2E8F0] rounded-3xl overflow-hidden cursor-pointer flex flex-col transition-all duration-300 hover:border-[#00D4FF]/40 hover:shadow-xl"
              >
                <div className="relative aspect-[16/9.5] overflow-hidden bg-[#0F172A]">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/60" />
                  <div className="absolute top-4 right-4 px-3.5 py-1 bg-white/90 backdrop-blur text-[#1E2937] text-xs font-medium tracking-widest rounded-full">
                    PROJECT {String(index + 1).padStart(2, '0')}
                  </div>
                </div>

                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="font-semibold text-3xl tracking-[-1.1px] mb-3 text-[#0F172A] group-hover:text-[#00D4FF] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[#475569] text-[15px] leading-snug mb-6 flex-1">{project.shortDesc}</p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.slice(0, 3).map((t, i) => (
                      <span key={i} className="text-xs px-3.5 py-1 bg-[#F1F5F9] text-[#475569] rounded-full font-medium tracking-wide">{t}</span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0] text-sm">
                    <div className="text-[#00D4FF] font-medium flex items-center gap-1.5 group-hover:gap-2 transition-all">
                      VIEW DETAILS <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-[#64748B] text-xs">Learn more →</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="max-w-5xl mx-auto px-6 py-24">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="uppercase text-xs tracking-[3px] text-[#00D4FF] font-medium mb-4">CHAPTER 03 — LET'S CONNECT</div>
          <h2 className="text-6xl font-semibold tracking-[-2.4px] text-[#0F172A]">Get In Touch</h2>
          <p className="mt-4 text-lg text-[#475569]">I’m always excited to collaborate on new robotics projects or discuss opportunities in engineering.</p>
        </div>

        <div className="grid md:grid-cols-5 gap-10">
          {/* Contact Form */}
          <div className="md:col-span-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-3xl p-9">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-xs tracking-widest text-[#64748B] block mb-2">YOUR NAME</label>
                <input 
                  type="text" name="name" value={formData.name} onChange={handleInputChange}
                  className="w-full bg-white border border-[#E2E8F0] px-6 py-[17px] rounded-2xl focus:outline-none focus:border-[#00D4FF] text-lg placeholder:text-[#94A3B8]" 
                  placeholder="John Doe" required 
                />
              </div>
              <div>
                <label className="text-xs tracking-widest text-[#64748B] block mb-2">EMAIL ADDRESS</label>
                <input 
                  type="email" name="email" value={formData.email} onChange={handleInputChange}
                  className="w-full bg-white border border-[#E2E8F0] px-6 py-[17px] rounded-2xl focus:outline-none focus:border-[#00D4FF] text-lg placeholder:text-[#94A3B8]" 
                  placeholder="you@domain.com" required 
                />
              </div>
              <div>
                <label className="text-xs tracking-widest text-[#64748B] block mb-2">MESSAGE</label>
                <textarea 
                  name="message" value={formData.message} onChange={handleInputChange} rows={6}
                  className="w-full resize-y bg-white border border-[#E2E8F0] px-6 py-5 rounded-3xl focus:outline-none focus:border-[#00D4FF] text-lg placeholder:text-[#94A3B8]" 
                  placeholder="Tell me about your project idea or collaboration opportunity..." required 
                />
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-3 bg-[#1E2937] hover:bg-[#0F172A] text-white py-4 rounded-2xl font-medium text-base transition disabled:opacity-70"
              >
                {isSubmitting ? "SENDING MESSAGE..." : "SEND MESSAGE"} 
                {!isSubmitting && <Mail className="w-4 h-4" />}
              </button>
            </form>

            {/* Success Notification - Functional UI Feedback */}
            <AnimatePresence>
              {submitSuccess && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-4 p-5 bg-[#00D4FF]/10 border border-[#00D4FF] text-[#0F172A] text-center rounded-2xl font-medium flex flex-col items-center gap-2"
                >
                  <div className="flex items-center gap-2 text-[#00D4FF]">
                    <MessageCircle className="w-5 h-5" />
                    <span className="font-semibold">Message Sent Successfully!</span>
                  </div>
                  <p className="text-sm text-[#334155]">Thank you, {formData.name || 'there'}. I'll get back to you within 24 hours.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Contact Info + Sent Messages (Functioning Feature) */}
          <div className="md:col-span-2 pt-1">
            <div className="bg-[#1E2937] text-white rounded-3xl p-9 text-sm">
              <div className="font-medium tracking-wide mb-7">DIRECT CONTACT</div>
              <div className="space-y-6 text-[#CBD5E1]">
                <div>
                  <div className="text-[#64748B] text-xs">EMAIL</div>
                  <a href="mailto:ayaanzackria16@gmail.com" className="hover:text-[#00D4FF] transition">ayaanzackria16@gmail.com</a>
                </div>
                <div>
                  <div className="text-[#64748B] text-xs">LOCATION</div>
                  Dubai, UAE
                </div>
                <div>
                  <div className="text-[#64748B] text-xs">SOCIAL</div>
                  <a href="https://github.com/mohammedayaan" target="_blank" className="inline-flex items-center gap-1.5 hover:text-[#00D4FF] transition">GitHub <ExternalLink className="w-3.5 h-3.5" /></a>
                </div>
              </div>
            </div>

            {/* Success confirmation stays in the form area */}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E2E8F0] py-9 text-center text-sm text-[#64748B]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <div>© {new Date().getFullYear()} Mohammed Ayaan. All Rights Reserved.</div>
          <div className="flex items-center gap-1">Crafted with passion for robotics <span className="text-[#00D4FF]">•</span></div>
        </div>
      </footer>

      {/* PROJECT DETAIL MODAL - Fully Functional and Polished */}
      <AnimatePresence>
        {isModalOpen && selectedProject && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-xl z-[60] flex items-center justify-center p-4 md:p-8" onClick={closeProject}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.96, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 30 }}
              transition={{ ease: [0.21, 0.92, 0.21, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl max-h-[92dvh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="relative h-[360px] md:h-[420px]">
                <img src={selectedProject.image} alt={selectedProject.title} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black/90" />
                
                <button onClick={closeProject} className="absolute top-6 right-6 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-[#1E2937] hover:bg-white transition">
                  <X size={19} />
                </button>
                
                <div className="absolute bottom-0 left-0 right-0 p-9 md:p-12 text-white">
                  <div className="uppercase tracking-[4px] text-xs text-[#00D4FF] mb-2"> PROJECT {selectedProject.id}</div>
                  <h3 className="text-6xl md:text-[68px] font-semibold tracking-[-3.2px] leading-none mb-3 pr-8">{selectedProject.title}</h3>
                </div>
              </div>

              <div className="p-9 md:p-12">
                <div className="grid md:grid-cols-12 gap-x-10 gap-y-9">
                  <div className="md:col-span-7">
                    <div className="prose prose-neutral max-w-none text-[#334155] leading-relaxed text-[15.5px]">
                      {selectedProject.description}
                    </div>
                    
                    <div className="mt-9">
                      <div className="font-medium text-[#0F172A] mb-3 text-sm tracking-widest">THE CHALLENGE</div>
                      <p className="text-[#475569] leading-snug">{selectedProject.challenge}</p>
                    </div>
                    <div className="mt-8">
                      <div className="font-medium text-[#0F172A] mb-3 text-sm tracking-widest">OUTCOME & IMPACT</div>
                      <p className="text-[#475569] leading-snug">{selectedProject.outcome}</p>
                    </div>
                  </div>

                  <div className="md:col-span-5 pt-2">
                    <div>
                      <div className="uppercase text-xs tracking-[3px] text-[#64748B] mb-4">TECHNOLOGY STACK</div>
                      <div className="flex flex-wrap gap-2 mb-9">
                        {selectedProject.tech.map((tech, index) => (
                          <div key={index} className="px-5 py-[9px] bg-[#F1F5F9] text-[#334155] text-sm font-medium tracking-wide rounded-full">{tech}</div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 pt-3 border-t border-[#E2E8F0]">
                       <a 
                        href="https://github.com/ayaanzackria16-techie" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center justify-between group px-6 py-[18px] border border-[#E2E8F0] hover:bg-[#F8FAFC] rounded-2xl text-sm font-medium transition-all"
                      >
                        VIEW SOURCE CODE <Github className="w-4 h-4 group-hover:text-[#00D4FF]" />
                      </a>
                      {/* {selectedProject.demo && (
                        <a 
                          href={selectedProject.demo} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center justify-between group px-6 py-[18px] border border-[#E2E8F0] hover:bg-[#F8FAFC] rounded-2xl text-sm font-medium transition-all"
                        >
                          LIVE DEMO <ExternalLink className="w-4 h-4 group-hover:text-[#00D4FF]" />
                        </a>
                      )} */}
                    </div>
                  </div>
                </div>

                <div className="mt-12 pt-7 border-t flex justify-center">
                  <button 
                    onClick={closeProject} 
                    className="px-10 py-3 text-sm tracking-widest text-[#64748B] hover:text-[#1E2937] transition font-medium"
                  >
                    CLOSE PROJECT DETAILS
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;

