import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Download, ChevronDown, Github, Linkedin, Mail, Cloud, Sun, Moon, User, Menu, X } from "lucide-react";
import { SiInstagram } from "react-icons/si";
import { useTheme } from "@/components/theme-provider";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";
import {
  SiPython, SiTypescript, SiCplusplus, SiC, SiFastapi, SiMongodb,
  SiPostgresql, SiRedis, SiReact, SiNextdotjs, SiTailwindcss,
  SiDocker, SiGithubactions, SiNginx, SiPostman
} from "react-icons/si";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  subject: z.string().min(5, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export default function Home() {
  const { toast } = useToast();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      if (!import.meta.env.VITE_EMAILJS_SERVICE_ID || !import.meta.env.VITE_EMAILJS_TEMPLATE_ID || !import.meta.env.VITE_EMAILJS_PUBLIC_KEY) {
        toast({
          title: "Setup Required",
          description: "Contact form setup required — see README for EmailJS configuration.",
          variant: "destructive",
        });
        return;
      }

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: values.name,
          from_email: values.email,
          subject: values.subject,
          message: values.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      toast({
        title: "Message Sent!",
        description: "Thanks for reaching out. I'll get back to you soon.",
      });
      form.reset();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again later.",
        variant: "destructive",
      });
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const stagger = {
    visible: { transition: { staggerChildren: 0.1 } }
  };

  const navLinks = ["About", "Skills", "Experience", "Projects", "Education", "Certifications", "Contact"];

  return (
    <div className="min-h-screen bg-background text-foreground font-mono">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <span className="font-bold text-xl tracking-tighter gradient-text">HP.</span>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6 text-sm">
            {navLinks.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-muted-foreground hover:text-primary transition-colors">
                {item}
              </a>
            ))}
            <button
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
              className="ml-2 p-2 rounded-full border border-border/50 hover:border-primary/50 text-muted-foreground hover:text-primary transition-all"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile Nav Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              data-testid="button-theme-toggle-mobile"
              className="p-2 rounded-full border border-border/50 hover:border-primary/50 text-muted-foreground hover:text-primary transition-all"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              data-testid="button-mobile-menu"
              className="p-2 text-muted-foreground hover:text-primary transition-colors"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-md px-4 py-4 flex flex-col gap-4 text-sm">
            {navLinks.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section — Two Column */}
      <section id="hero" className="min-h-[100dvh] pt-16 flex items-center relative overflow-hidden mesh-bg">
        <div className="container mx-auto px-4 z-10 w-full">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-8 py-12 md:py-0"
          >
            {/* LEFT — Text Content */}
            <motion.div
              variants={fadeInUp}
              className="flex-1 flex flex-col items-start text-left max-w-xl"
            >
              <motion.span
                variants={fadeInUp}
                className="text-sm font-sans text-primary/80 tracking-widest uppercase mb-4"
              >
                AI / ML Engineer
              </motion.span>

              <motion.h1
                variants={fadeInUp}
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-5 leading-tight"
              >
                Harish<br />
                <span className="gradient-text">Palanivel</span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-base md:text-lg text-muted-foreground font-sans leading-relaxed mb-10 max-w-md"
              >
                Specializing in LLM-powered applications, RAG systems, and scalable APIs.
                Building and deploying real-world AI products from scratch.
              </motion.p>

              <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-4">
                <a href="#contact">
                  <Button
                    size="lg"
                    data-testid="button-hero-contact"
                    className="rounded-full px-8 gap-2 shadow-[0_0_20px_hsla(262,83%,58%,0.4)] hover:shadow-[0_0_30px_hsla(262,83%,58%,0.6)] transition-all"
                  >
                    Let's Talk <Mail className="w-4 h-4" />
                  </Button>
                </a>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full bg-transparent border-primary/20 hover:border-primary/50"
                    asChild
                  >
                    <a href="https://github.com/Harish1404" target="_blank" rel="noreferrer" data-testid="link-hero-github">
                      <Github className="w-5 h-5" />
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full bg-transparent border-primary/20 hover:border-primary/50"
                    asChild
                  >
                    <a href="https://linkedin.com/in/harish-palanivel-88b5901b7" target="_blank" rel="noreferrer" data-testid="link-hero-linkedin">
                      <Linkedin className="w-5 h-5" />
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full bg-transparent border-primary/20 hover:border-primary/50"
                    asChild
                  >
                    <a href="https://instagram.com/placeholder" target="_blank" rel="noreferrer" data-testid="link-hero-instagram">
                      <SiInstagram className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </motion.div>
            </motion.div>

            {/* RIGHT — Photo Placeholder (portrait: head-to-hip) */}
            <motion.div
              variants={fadeInUp}
              className="flex-shrink-0 flex items-end justify-center"
            >
              {/* Portrait frame — taller than wide, like a head-to-hip photo */}
              <div className="relative w-[260px] md:w-[300px] lg:w-[340px] aspect-[3/4] rounded-2xl overflow-hidden border-2 border-primary/30 shadow-[0_0_60px_hsla(262,83%,58%,0.25)] bg-card group">
                {/* Animated gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 z-10 pointer-events-none" />
                {/* Placeholder content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted-foreground group-hover:text-primary/70 transition-colors z-20">
                  <div className="w-16 h-16 rounded-full bg-muted/60 flex items-center justify-center">
                    <User className="w-8 h-8" />
                  </div>
                  <span className="text-xs font-sans tracking-wide opacity-70">Upload your photo here</span>
                </div>
                {/* Corner accent lines */}
                <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-primary/50 rounded-tl-sm z-20" />
                <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-accent/50 rounded-br-sm z-20" />
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
        >
          <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
            <ChevronDown className="w-6 h-6" />
          </a>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-4">
              <span className="text-primary">01.</span> About Me
              <div className="h-[1px] bg-border flex-1 ml-4"></div>
            </motion.h2>
            
            <motion.div variants={fadeInUp} className="prose prose-invert max-w-none font-sans text-lg text-muted-foreground leading-relaxed">
              <p>
                I am an AI/ML Engineer with a deep focus on crafting intelligent, scalable applications. My expertise lies at the intersection of modern web development and artificial intelligence, specializing in Large Language Models (LLMs), Retrieval-Augmented Generation (RAG) systems, and robust API architectures.
              </p>
              <p className="mt-4">
                With a strong foundation in Python, LangChain, FastAPI, and React, I don't just train models — I build end-to-end products that solve real-world problems. Whether it's developing an AI-driven healthcare assistant or predicting financial outcomes with machine learning, my goal is always to deliver precision, performance, and tangible value.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-card/50 relative">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
              <span className="text-accent">02.</span> Tech Stack
              <div className="h-[1px] bg-border flex-1 ml-4"></div>
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <SkillCategory 
                title="AI & Machine Learning"
                skills={[
                  { name: "LangChain", icon: <span className="font-bold">LC</span> },
                  { name: "LangGraph", icon: <span className="font-bold">LG</span> },
                  { name: "OpenAI / Gemini", icon: <span className="font-bold">AI</span> },
                  { name: "RAG & Agents", icon: <span className="font-bold">RAG</span> },
                  { name: "FAISS / Vectors", icon: <span className="font-bold">VDB</span> },
                ]}
              />
              <SkillCategory 
                title="Languages & Backend"
                skills={[
                  { name: "Python", icon: <SiPython /> },
                  { name: "FastAPI", icon: <SiFastapi /> },
                  { name: "TypeScript", icon: <SiTypescript /> },
                  { name: "MongoDB", icon: <SiMongodb /> },
                  { name: "PostgreSQL", icon: <SiPostgresql /> },
                  { name: "Redis", icon: <SiRedis /> },
                  { name: "C/C++", icon: <SiCplusplus /> },
                ]}
              />
              <SkillCategory 
                title="Frontend & DevOps"
                skills={[
                  { name: "React", icon: <SiReact /> },
                  { name: "Next.js", icon: <SiNextdotjs /> },
                  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
                  { name: "Docker", icon: <SiDocker /> },
                  { name: "AWS", icon: <Cloud className="w-5 h-5" /> },
                  { name: "GitHub Actions", icon: <SiGithubactions /> },
                  { name: "Nginx", icon: <SiNginx /> },
                ]}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 relative">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
              <span className="text-primary">03.</span> Experience
              <div className="h-[1px] bg-border flex-1 ml-4"></div>
            </motion.h2>

            <div className="space-y-12">
              <motion.div variants={fadeInUp} className="relative pl-8 md:pl-0">
                <div className="md:grid md:grid-cols-[200px_1fr] gap-8">
                  <div className="text-muted-foreground font-mono text-sm mb-2 md:mb-0 md:text-right mt-1">
                    Apr 2025 – Present
                  </div>
                  <div className="relative border-l-2 border-border pl-8 md:pl-8 pb-8 -ml-[33px] md:-ml-0">
                    <div className="absolute w-4 h-4 rounded-full bg-primary -left-[9px] top-1 shadow-[0_0_10px_hsla(262,83%,58%,0.5)]"></div>
                    <h3 className="text-xl font-bold">Technical Analyst</h3>
                    <h4 className="text-accent mb-4 font-sans">Revature · Chennai</h4>
                    <ul className="space-y-3 text-muted-foreground font-sans text-sm md:text-base list-disc list-outside ml-4">
                      <li>Hands-on experience with Python and SQL through structured training and project development, applying concepts in a full-stack context.</li>
                      <li>Built and contributed to projects spanning backend APIs, database design, and front-end integration.</li>
                      <li>Mentored students in building full-stack applications, including FastAPI-based authorization systems and MongoDB-integrated backends.</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-card/50 relative">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
              <span className="text-accent">04.</span> Selected Projects
              <div className="h-[1px] bg-border flex-1 ml-4"></div>
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ProjectCard 
                title="AI-Powered Symptom Analysis"
                description="AI-driven chatbot assisting trauma patients by analyzing symptoms, providing support, and connecting them to doctors. Integrated NLP for real-time assessment."
                tags={["Python", "LangChain", "FastAPI", "NLP"]}
              />
              <ProjectCard 
                title="Loan Approval Prediction Engine"
                description="Machine learning model to predict loan approvals based on applicant details. Implemented data preprocessing, feature engineering, and model optimization."
                tags={["Python", "scikit-learn", "pandas"]}
              />
              <ProjectCard 
                title="E-Commerce Platform with DevOps"
                description="Production-ready e-commerce application with role-based admin controls and secure RESTful APIs. Containerized and automated CI/CD."
                tags={["Next.js", "FastAPI", "MongoDB", "Docker", "Actions"]}
              />
              <ProjectCard 
                title="Employee Performance Platform"
                description="Full-stack HR management platform tracking employee performance and skill gaps with role-based access control and responsive UI."
                tags={["React", "FastAPI", "PostgreSQL"]}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 relative">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
              <span className="text-primary">05.</span> Education
              <div className="h-[1px] bg-border flex-1 ml-4" />
            </motion.h2>

            <div className="space-y-6">
              <motion.div variants={fadeInUp}>
                <Card className="bg-background border-border/50 hover:border-primary/40 transition-colors">
                  <CardHeader className="flex flex-row items-start justify-between gap-4">
                    <div>
                      <CardTitle className="text-lg">B.Tech — Computer Science with AI &amp; ML</CardTitle>
                      <CardDescription className="text-accent mt-1 text-sm font-sans">
                        SRM Institute of Science and Technology · Chennai, India
                      </CardDescription>
                    </div>
                    <span className="shrink-0 text-xs font-mono text-muted-foreground bg-muted/50 px-3 py-1 rounded-full">
                      2020 – 2024
                    </span>
                  </CardHeader>
                  <CardContent className="font-sans text-sm text-muted-foreground pt-0">
                    <p className="text-foreground font-mono text-base">
                      CGPA: <span className="text-primary">8.68</span>
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Card className="bg-background border-border/50 hover:border-primary/40 transition-colors">
                  <CardHeader className="flex flex-row items-start justify-between gap-4">
                    <div>
                      <CardTitle className="text-lg">Higher Secondary — Computer Science</CardTitle>
                      <CardDescription className="text-accent mt-1 text-sm font-sans">
                        Chennai, India
                      </CardDescription>
                    </div>
                    <span className="shrink-0 text-xs font-mono text-muted-foreground bg-muted/50 px-3 py-1 rounded-full">
                      2018 – 2020
                    </span>
                  </CardHeader>
                  <CardContent className="font-sans text-sm text-muted-foreground pt-0">
                    <p className="text-foreground font-mono text-base">
                      State Board · Class XII
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-24 bg-card/30 relative border-t border-border/30">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
              <span className="text-accent">06.</span> Certifications
              <div className="h-[1px] bg-border flex-1 ml-4" />
            </motion.h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { title: "Python for Data Science", issuer: "NPTEL", year: "2023" },
                { title: "Developer Virtual Experience Program", issuer: "Accenture", year: "2023" },
              ].map((cert) => (
                <motion.div key={cert.title} variants={fadeInUp}>
                  <Card className="bg-background border-border/50 hover:border-accent/40 hover:shadow-[0_4px_20px_-6px_hsla(188,94%,43%,0.25)] transition-all duration-300">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="w-8 h-8 rounded-md bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-accent text-xs font-bold font-mono">✓</span>
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-base font-sans leading-snug">{cert.title}</CardTitle>
                          <CardDescription className="mt-1 text-xs">
                            {cert.issuer} · {cert.year}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-card/30 relative border-t border-border/50">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-primary">05.</span> Get In Touch
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground font-sans mb-12 max-w-xl mx-auto">
              Currently open to new opportunities. Whether you have a question or just want to say hi, my inbox is always open.
            </motion.p>

            <motion.div variants={fadeInUp}>
              <Card className="bg-background/50 border-border/50 backdrop-blur text-left">
                <CardContent className="pt-6">
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Name</FormLabel>
                              <FormControl>
                                <Input placeholder="John Doe" {...field} className="bg-background/50" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                <Input placeholder="john@example.com" {...field} className="bg-background/50" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <FormField
                        control={form.control}
                        name="subject"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Subject</FormLabel>
                            <FormControl>
                              <Input placeholder="Project Inquiry" {...field} className="bg-background/50" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Message</FormLabel>
                            <FormControl>
                              <Textarea placeholder="Hello..." className="min-h-[120px] bg-background/50" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                        {form.formState.isSubmitting ? "Sending..." : "Send Message"}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border/30 bg-card/30">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">

            {/* Brand */}
            <div className="flex flex-col items-center md:items-start gap-2">
              <span className="font-bold text-2xl tracking-tighter gradient-text">HP.</span>
              <p className="text-xs text-muted-foreground font-sans max-w-[220px] text-center md:text-left">
                AI/ML Engineer — building intelligent systems that matter.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              {[
                {
                  href: "https://linkedin.com/in/harish-palanivel-88b5901b7",
                  label: "LinkedIn",
                  icon: <Linkedin className="w-5 h-5" />,
                  color: "hover:text-[#0A66C2]",
                },
                {
                  href: "https://github.com/Harish1404",
                  label: "GitHub",
                  icon: <Github className="w-5 h-5" />,
                  color: "hover:text-foreground",
                },
                {
                  href: "https://instagram.com/placeholder",
                  label: "Instagram",
                  icon: <SiInstagram className="w-5 h-5" />,
                  color: "hover:text-[#E1306C]",
                },
              ].map(({ href, label, icon, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  data-testid={`link-footer-${label.toLowerCase()}`}
                  aria-label={label}
                  className={`p-3 rounded-full border border-border/40 text-muted-foreground ${color} hover:border-primary/40 transition-all duration-200 hover:scale-110 hover:shadow-[0_0_15px_hsla(262,83%,58%,0.2)]`}
                >
                  {icon}
                </a>
              ))}
            </div>

            {/* Copyright */}
            <div className="text-xs text-muted-foreground font-sans text-center md:text-right">
              <p>© {new Date().getFullYear()} Harish Palanivel.</p>
              <p className="mt-1 opacity-60">Built with React & Tailwind CSS</p>
            </div>

          </div>
        </div>
      </footer>
    </div>
  );
}

function SkillCategory({ title, skills }: { title: string, skills: { name: string, icon: React.ReactNode }[] }) {
  return (
    <Card className="bg-background border-border/50 overflow-hidden group hover:border-primary/50 transition-colors">
      <CardHeader className="bg-muted/30 pb-4">
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="flex flex-wrap gap-3">
          {skills.map(s => (
            <div key={s.name} className="flex items-center gap-2 bg-muted/50 px-3 py-1.5 rounded-md text-sm text-muted-foreground group-hover:text-foreground transition-colors">
              <span className="text-primary/70">{s.icon}</span>
              <span className="font-sans">{s.name}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function ProjectCard({ title, description, tags, githubUrl = "#" }: { title: string, description: string, tags: string[], githubUrl?: string }) {
  return (
    <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
      <Card className="bg-background border-border/50 h-full flex flex-col hover:-translate-y-2 transition-transform duration-300 hover:shadow-[0_10px_30px_-15px_hsla(188,94%,43%,0.3)] hover:border-accent/50 cursor-default group">
        <CardHeader className="relative">
          <CardTitle className="text-xl group-hover:text-accent transition-colors pr-10">{title}</CardTitle>
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            data-testid={`link-project-github-${title.replace(/\s+/g, "-").toLowerCase()}`}
            aria-label={`GitHub — ${title}`}
            className="absolute top-4 right-4 p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all"
          >
            <Github className="w-4 h-4" />
          </a>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col">
          <p className="text-muted-foreground font-sans text-sm leading-relaxed mb-6 flex-1">
            {description}
          </p>
          <div className="flex flex-wrap gap-2 mt-auto">
            {tags.map(tag => (
              <Badge key={tag} variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary font-mono font-normal">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
