import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import emailjs from "@emailjs/browser";
import { 
  FaGithub, FaLinkedin, FaEnvelope, FaDownload, 
  FaChalkboardTeacher, FaCode, FaLaptopCode 
} from "react-icons/fa";
import { SiReact, SiNodedotjs, SiMongodb, SiPython, SiJavascript, SiTailwindcss } from "react-icons/si";

// --- DATA SECTION ---
const experienceData = [
  {
    role: "Full Stack Trainer & Software Engineer",
    company: "Entri App",
    period: "2021 - Present",
    desc: "Leading full-stack development curriculums and contributing to internal software solutions. Mentoring students to bridge the gap between theory and industry standards."
  },
  {
    role: "Full Stack Faculty",
    company: "Arcite School of Data Science",
    period: "2020 - 2021",
    desc: "Designed and delivered comprehensive data science and web development modules. focused on MERN stack technologies."
  },
  {
    role: "Faculty & Consultant",
    company: "One Team Solutions",
    period: "2019 - 2020",
    desc: "Provided corporate training and consultancy for web technologies. Assisted in curriculum development for junior developers."
  },
  {
    role: "Full Stack Trainer",
    company: "GTEC",
    period: "2018 - 2019",
    desc: "Started the journey of mentoring, focusing on core programming concepts and web fundamentals."
  }
];

const skillsData = [
  { name: "React", icon: <SiReact /> },
  { name: "Node.js", icon: <SiNodedotjs /> },
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "Python", icon: <SiPython /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "Tailwind", icon: <SiTailwindcss /> },
];

// --- COMPONENTS ---

const Navbar = () => (
  <nav className="fixed w-full top-0 z-50 bg-slate-900/90 backdrop-blur-sm border-b border-slate-800 text-slate-200 py-4 px-6 flex justify-between items-center">
    <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
      Ashiq N.
    </h1>
    <ul className="hidden md:flex gap-8 font-medium">
      {['About', 'Experience', 'Skills', 'Contact'].map((item) => (
        <li key={item}>
          <a href={`#${item.toLowerCase()}`} className="hover:text-teal-400 transition-colors">
            {item}
          </a>
        </li>
      ))}
    </ul>
    <a 
      href="/path-to-your-cv.pdf" 
      download 
      className="flex items-center gap-2 border border-teal-400 text-teal-400 px-4 py-2 rounded-full hover:bg-teal-400 hover:text-slate-900 transition-all font-semibold"
    >
      <FaDownload /> CV
    </a>
  </nav>
);

const Hero = () => (
  <section id="about" className="min-h-screen flex flex-col justify-center items-center text-center px-4 bg-slate-900 pt-20">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-xl text-teal-400 font-mono mb-4">Hello, I'm</h2>
      <h1 className="text-5xl md:text-7xl font-bold text-slate-100 mb-6">Ashiq N</h1>
      <div className="text-2xl md:text-4xl text-slate-400 font-semibold mb-8 h-20">
        <Typewriter
          options={{
            strings: [
              "Full Stack Developer",
              "Tech Mentor (5+ Years)",
              "MERN Stack Specialist",
              "Software Engineer"
            ],
            autoStart: true,
            loop: true,
            delay: 75,
          }}
        />
      </div>
      <p className="max-w-2xl text-slate-400 mx-auto leading-relaxed mb-10">
        Bridging the gap between complex code and creative solutions. With over 5 years 
        of experience in development and teaching, I build scalable applications and 
        empower the next generation of developers.
      </p>
      <div className="flex gap-6 justify-center">
        <SocialLink href="https://github.com/yourusername" icon={<FaGithub />} />
        <SocialLink href="https://linkedin.com/in/yourusername" icon={<FaLinkedin />} />
        <SocialLink href="mailto:your@email.com" icon={<FaEnvelope />} />
      </div>
    </motion.div>
  </section>
);

const SocialLink = ({ href, icon }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer"
    className="text-3xl text-slate-400 hover:text-teal-400 hover:-translate-y-1 transition-all"
  >
    {icon}
  </a>
);

const Experience = () => (
  <section id="experience" className="py-20 bg-slate-800/50 px-4">
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-slate-100 mb-12 text-center flex items-center justify-center gap-3">
        <FaChalkboardTeacher className="text-teal-400" /> Professional Journey
      </h2>
      <div className="grid md:grid-cols-2 gap-8">
        {experienceData.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-slate-900 p-6 rounded-xl border border-slate-700 hover:border-teal-400/50 transition-colors shadow-lg"
          >
            <span className="text-teal-400 text-sm font-mono">{exp.period}</span>
            <h3 className="text-xl font-bold text-slate-100 mt-2">{exp.role}</h3>
            <h4 className="text-lg text-slate-400 mb-4">{exp.company}</h4>
            <p className="text-slate-500 text-sm leading-relaxed">{exp.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Skills = () => (
  <section id="skills" className="py-20 bg-slate-900 px-4">
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-slate-100 mb-12 flex items-center justify-center gap-3">
        <FaLaptopCode className="text-teal-400" /> Technical Arsenal
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {skillsData.map((skill, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-slate-800 p-6 rounded-lg flex flex-col items-center gap-4 border border-slate-700 hover:border-teal-400 transition-colors"
          >
            <div className="text-5xl text-teal-400">{skill.icon}</div>
            <span className="text-slate-200 font-semibold">{skill.name}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("Sending...");

    // REPLACE THESE WITH YOUR ACTUAL EMAILJS KEYS
    // emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form.current, 'YOUR_PUBLIC_KEY')
    
    // Simulating success for demo
    setTimeout(() => {
        setStatus("Message sent successfully!");
        e.target.reset();
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 bg-slate-800/50 px-4">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-100 mb-8 text-center">Get In Touch</h2>
        <form ref={form} onSubmit={sendEmail} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-slate-400 text-sm">Name</label>
              <input type="text" name="user_name" required className="bg-slate-900 border border-slate-700 rounded-lg p-3 text-slate-200 focus:outline-none focus:border-teal-400" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-slate-400 text-sm">Email</label>
              <input type="email" name="user_email" required className="bg-slate-900 border border-slate-700 rounded-lg p-3 text-slate-200 focus:outline-none focus:border-teal-400" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-slate-400 text-sm">Message</label>
            <textarea name="message" rows="5" required className="bg-slate-900 border border-slate-700 rounded-lg p-3 text-slate-200 focus:outline-none focus:border-teal-400"></textarea>
          </div>
          <button type="submit" className="w-full bg-teal-500 hover:bg-teal-600 text-slate-900 font-bold py-3 rounded-lg transition-all transform active:scale-95">
            Send Message
          </button>
          {status && <p className="text-center text-teal-400 mt-4 animate-pulse">{status}</p>}
        </form>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-slate-900 py-6 text-center text-slate-500 text-sm border-t border-slate-800">
    <p>© {new Date().getFullYear()} Ashiq N. Built with React & Tailwind.</p>
  </footer>
);

export default function App() {
  return (
    <div className="bg-slate-900 min-h-screen text-slate-200 font-sans selection:bg-teal-400 selection:text-slate-900">
      <Navbar />
      <Hero />
      <Experience />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}