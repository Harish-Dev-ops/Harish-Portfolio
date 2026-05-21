import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Download, ChevronDown, Github, Linkedin, Mail, Cloud } from "lucide-react";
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

  return (
    <div className="min-h-screen bg-background text-foreground font-mono">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <span className="font-bold text-xl tracking-tighter gradient-text">HP.</span>
          <div className="hidden md:flex gap-6 text-sm">
            {["About", "Skills", "Experience", "Projects", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-muted-foreground hover:text-primary transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-[100dvh] pt-16 flex flex-col items-center justify-center relative overflow-hidden mesh-bg">
        <div className="container mx-auto px-4 z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="flex flex-col items-center text-center max-w-3xl mx-auto"
          >
            <motion.div variants={fadeInUp} className="mb-8 relative group">
              <div className="w-32 h-32 rounded-full bg-card border-2 border-primary/50 flex items-center justify-center overflow-hidden relative shadow-[0_0_30px_hsla(262,83%,58%,0.3)]">
                <div className="text-center text-muted-foreground group-hover:text-primary transition-colors flex flex-col items-center gap-2">
                  <Mail className="w-6 h-6" />
                  <span className="text-[10px] font-sans">Add Photo</span>
                </div>
              </div>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-4">
              Harish Palanivel
            </motion.h1>
            
            <motion.h2 variants={fadeInUp} className="text-xl md:text-3xl font-light text-muted-foreground mb-6 gradient-text">
              AI/ML Engineer
            </motion.h2>
            
            <motion.p variants={fadeInUp} className="text-base md:text-lg text-muted-foreground max-w-2xl mb-10 font-sans leading-relaxed">
              Specializing in LLM-powered applications, RAG systems, and scalable APIs. Building and deploying real-world AI products from scratch.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center gap-4">
              <a href="#contact">
                <Button size="lg" className="rounded-full px-8 gap-2 shadow-[0_0_20px_hsla(262,83%,58%,0.4)] hover:shadow-[0_0_30px_hsla(262,83%,58%,0.6)] transition-all">
                  Let's Talk <Mail className="w-4 h-4" />
                </Button>
              </a>
              <div className="flex gap-4">
                <Button variant="outline" size="icon" className="rounded-full bg-transparent border-primary/20 hover:border-primary/50" asChild>
                  <a href="https://github.com/Harish1404" target="_blank" rel="noreferrer"><Github className="w-5 h-5" /></a>
                </Button>
                <Button variant="outline" size="icon" className="rounded-full bg-transparent border-primary/20 hover:border-primary/50" asChild>
                  <a href="https://linkedin.com/in/harish-palanivel-88b5901b7" target="_blank" rel="noreferrer"><Linkedin className="w-5 h-5" /></a>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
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

      {/* Education & Certs */}
      <section id="education" className="py-24 relative">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid md:grid-cols-2 gap-12"
          >
            <div>
              <motion.h2 variants={fadeInUp} className="text-2xl font-bold mb-8 flex items-center gap-4">
                Education
              </motion.h2>
              <motion.div variants={fadeInUp}>
                <Card className="bg-background border-border/50">
                  <CardHeader>
                    <CardTitle className="text-lg">B.Tech CS with AI & ML</CardTitle>
                    <CardDescription className="text-accent">SRM Institute of Science and Technology</CardDescription>
                  </CardHeader>
                  <CardContent className="font-sans text-sm text-muted-foreground">
                    <p>2020 – 2024 · Chennai, India</p>
                    <p className="mt-2 text-foreground font-mono">CGPA: 8.68</p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            <div>
              <motion.h2 variants={fadeInUp} className="text-2xl font-bold mb-8 flex items-center gap-4">
                Certifications
              </motion.h2>
              <motion.div variants={fadeInUp} className="space-y-4">
                <Card className="bg-background border-border/50">
                  <CardHeader className="py-4">
                    <CardTitle className="text-base font-sans">Python for Data Science</CardTitle>
                    <CardDescription>NPTEL</CardDescription>
                  </CardHeader>
                </Card>
                <Card className="bg-background border-border/50">
                  <CardHeader className="py-4">
                    <CardTitle className="text-base font-sans">Developer Virtual Experience</CardTitle>
                    <CardDescription>Accenture</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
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
      <footer className="py-8 text-center text-sm text-muted-foreground border-t border-border/20">
        <div className="container mx-auto px-4">
          <p>Built with React & Tailwind CSS. © {new Date().getFullYear()} Harish Palanivel.</p>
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

function ProjectCard({ title, description, tags }: { title: string, description: string, tags: string[] }) {
  return (
    <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
      <Card className="bg-background border-border/50 h-full flex flex-col hover:-translate-y-2 transition-transform duration-300 hover:shadow-[0_10px_30px_-15px_hsla(188,94%,43%,0.3)] hover:border-accent/50 cursor-default">
        <CardHeader>
          <CardTitle className="text-xl group-hover:text-accent transition-colors">{title}</CardTitle>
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
