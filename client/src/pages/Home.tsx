import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { HeroScene } from "@/components/HeroScene";
import { SectionHeader } from "@/components/SectionHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { SkillBar } from "@/components/SkillBar";
import { ContactForm } from "@/components/ContactForm";
import { ArrowDown, Code, Server, Terminal, Database, Cpu, Globe } from "lucide-react";

export default function Home() {
  return (
    <div className="bg-background min-h-screen text-foreground relative cyber-grid">
      <Navigation />

      {/* HERO SECTION */}
      <section className="h-screen w-full relative flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
            <Suspense fallback={null}>
              <HeroScene />
            </Suspense>
          </Canvas>
        </div>
        
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-neon-green font-mono mb-4 tracking-widest text-sm md:text-base glitch-hover">
              HI, MY NAME IS
            </h2>
            <h1 className="text-5xl md:text-8xl font-bold font-mono text-white mb-6 tracking-tighter mix-blend-difference">
              ALEX_DEV
            </h1>
            <h3 className="text-2xl md:text-4xl text-gray-400 font-light mb-8">
              I build <span className="text-neon-pink font-mono">digital_experiences</span>.
            </h3>
            
            <a 
              href="#projects" 
              className="inline-block px-8 py-3 border border-neon-green text-neon-green hover:bg-neon-green hover:text-black transition-all duration-300 font-mono text-sm tracking-wider"
            >
              CHECKOUT MY WORK
            </a>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white animate-bounce"
        >
          <ArrowDown className="text-neon-cyan" />
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 px-4 bg-black/80 backdrop-blur-sm border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <SectionHeader title="01. ABOUT ME" color="green" />
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-lg text-gray-300 leading-relaxed font-light">
              <p className="mb-6">
                I'm a <span className="text-neon-green font-mono">Full Stack Developer</span> obsessed with creating polished, performant, and interactive web applications. My journey started with a simple "Hello World" and evolved into architecting complex systems.
              </p>
              <p>
                I specialize in the React ecosystem but I'm never afraid to jump into the backend with Node.js, Go, or Python. When I'm not coding, I'm exploring new aesthetics in generative art or optimizing my Vim configuration.
              </p>
            </div>
            
            <div className="relative group">
              <div className="absolute inset-0 border-2 border-neon-green transform translate-x-4 translate-y-4 transition-transform group-hover:translate-x-2 group-hover:translate-y-2" />
              <div className="relative bg-zinc-900 aspect-square overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                 {/* Unsplash image: Person coding / hacker vibes */}
                <img 
                  src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=1000&auto=format&fit=crop" 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <SectionHeader title="02. EXPERIENCE" align="right" color="pink" />
          
          <div className="space-y-12 border-l border-white/10 ml-4 md:ml-0 pl-8 md:pl-0">
            {[
              {
                role: "Senior Frontend Engineer",
                company: "CyberTech Industries",
                period: "2022 - Present",
                desc: "Leading the frontend team in rebuilding the core platform using Next.js and Tailwind. Improved performance by 40%."
              },
              {
                role: "Full Stack Developer",
                company: "Neon Systems",
                period: "2020 - 2022",
                desc: "Developed and maintained multiple client projects. Integrated Stripe payments and real-time WebSocket features."
              },
              {
                role: "Junior Web Developer",
                company: "Pixel Perfect",
                period: "2018 - 2020",
                desc: "Collaborated with designers to implement pixel-perfect UI components. Mastered CSS Grid and Flexbox."
              }
            ].map((job, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="relative md:pl-8"
              >
                <div className="absolute -left-[37px] top-1 w-4 h-4 bg-black border-2 border-neon-pink rounded-full hidden md:block" />
                <h3 className="text-xl font-bold text-white font-mono">{job.role}</h3>
                <h4 className="text-neon-pink text-sm mb-2 font-mono">@ {job.company} // {job.period}</h4>
                <p className="text-gray-400 max-w-2xl">{job.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="py-24 px-4 bg-white/5">
        <div className="max-w-6xl mx-auto">
          <SectionHeader title="03. TECH STACK" align="center" color="cyan" />
          
          <div className="grid md:grid-cols-2 gap-16 mt-16">
            <div>
               <h3 className="text-2xl font-mono text-white mb-8 flex items-center gap-3">
                 <Code className="text-neon-cyan" /> FRONTEND
               </h3>
               <SkillBar name="React / Next.js" percentage={95} color="bg-neon-cyan" delay={0} />
               <SkillBar name="TypeScript" percentage={90} color="bg-neon-cyan" delay={0.1} />
               <SkillBar name="TailwindCSS" percentage={98} color="bg-neon-cyan" delay={0.2} />
               <SkillBar name="Three.js / WebGL" percentage={75} color="bg-neon-cyan" delay={0.3} />
            </div>
            
            <div>
               <h3 className="text-2xl font-mono text-white mb-8 flex items-center gap-3">
                 <Server className="text-neon-pink" /> BACKEND
               </h3>
               <SkillBar name="Node.js" percentage={85} color="bg-neon-pink" delay={0.4} />
               <SkillBar name="PostgreSQL" percentage={80} color="bg-neon-pink" delay={0.5} />
               <SkillBar name="GraphQL" percentage={70} color="bg-neon-pink" delay={0.6} />
               <SkillBar name="Docker / CI/CD" percentage={65} color="bg-neon-pink" delay={0.7} />
            </div>
          </div>

          {/* Floating tech badges */}
          <div className="mt-16 flex flex-wrap justify-center gap-4">
            {["Git", "Figma", "Redux", "Jest", "AWS", "Vercel", "WebSockets", "Vite"].map((tech) => (
              <span key={tech} className="px-4 py-2 border border-white/10 bg-black/40 text-gray-300 font-mono text-sm hover:border-neon-green hover:text-neon-green transition-colors cursor-default">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="04. FEATURED PROJECTS" color="green" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard 
              index={0}
              title="Neon Dashboard"
              description="A real-time analytics dashboard with heavy data visualization and websocket integration for live updates."
              tags={["React", "D3.js", "WebSockets"]}
              imageUrl="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop"
              demoUrl="#"
              repoUrl="#"
            />
            <ProjectCard 
              index={1}
              title="Cyber Commerce"
              description="E-commerce platform with 3D product previews and a seamless checkout experience powered by Stripe."
              tags={["Next.js", "Three.js", "Stripe"]}
              imageUrl="https://images.unsplash.com/photo-1614064641938-3e852943722d?q=80&w=1000&auto=format&fit=crop"
              demoUrl="#"
              repoUrl="#"
            />
            <ProjectCard 
              index={2}
              title="AI Chat Interface"
              description="Minimalist chat interface for LLMs featuring streaming responses, markdown support, and code highlighting."
              tags={["TypeScript", "OpenAI", "Tailwind"]}
              imageUrl="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop"
              demoUrl="#"
              repoUrl="#"
            />
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 px-4 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neon-green/5 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="max-w-3xl mx-auto relative z-10">
          <SectionHeader title="05. GET IN TOUCH" align="center" color="cyan" subtitle="Have a project in mind? Let's build something extraordinary." />
          
          <ContactForm />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 border-t border-white/10 bg-black text-center">
        <p className="font-mono text-gray-500 text-sm">
          DESIGNED & BUILT BY <span className="text-neon-green">ALEX_DEV</span>
        </p>
        <p className="text-xs text-gray-700 mt-2 font-mono">
          © {new Date().getFullYear()} ALL RIGHTS RESERVED
        </p>
      </footer>
    </div>
  );
}
