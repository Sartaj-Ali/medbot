import { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { 
  Terminal, 
  Database, 
  BrainCircuit, 
  LineChart, 
  Network,
  Cpu,
  ChevronRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Send,
  Eye,
  MessageSquare,
  TrendingUp,
  ShieldAlert
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";

const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Contact", href: "#contact" },
];

const SKILLS = [
  { name: "Python", category: "Language" },
  { name: "TensorFlow", category: "Framework" },
  { name: "PyTorch", category: "Framework" },
  { name: "Scikit-Learn", category: "Library" },
  { name: "NLP", category: "Domain" },
  { name: "Computer Vision", category: "Domain" },
  { name: "Deep Learning", category: "Domain" },
  { name: "Data Visualization", category: "Skill" },
  { name: "SQL", category: "Language" },
  { name: "AWS / GCP", category: "Cloud" },
];

const SERVICES = [
  {
    title: "ML Model Development",
    description: "End-to-end design, training, and deployment of custom machine learning models tailored to your specific business constraints.",
    icon: <BrainCircuit className="w-8 h-8 text-primary" />
  },
  {
    title: "Data Analysis & Visualization",
    description: "Transforming raw, complex datasets into clear, actionable insights through interactive dashboards and statistical analysis.",
    icon: <LineChart className="w-8 h-8 text-primary" />
  },
  {
    title: "NLP Solutions",
    description: "Building intelligent systems that understand, process, and generate human language—from chatbots to sentiment analysis.",
    icon: <MessageSquare className="w-8 h-8 text-primary" />
  },
  {
    title: "Computer Vision",
    description: "Developing systems that extract meaningful information from digital images, videos, and other visual inputs.",
    icon: <Eye className="w-8 h-8 text-primary" />
  }
];

const PROJECTS = [
  {
    title: "Autonomous Anomaly Detection",
    category: "Deep Learning / Computer Vision",
    description: "A real-time defect detection pipeline for manufacturing lines, achieving 99.4% accuracy using custom PyTorch CNN architectures deployed on edge devices.",
    image: "/project1.jpg",
    tags: ["PyTorch", "OpenCV", "CUDA", "Edge AI"]
  },
  {
    title: "Enterprise Knowledge LLM",
    category: "NLP / RAG",
    description: "Built a secure Retrieval-Augmented Generation system allowing employees to semantic-search across millions of internal documents with sub-second latency.",
    image: "/project2.jpg",
    tags: ["LangChain", "Vector DB", "Transformers", "FastAPI"]
  },
  {
    title: "Predictive Market Signals",
    category: "Time Series / Forecasting",
    description: "Developed a robust LSTM-based forecasting model processing high-frequency trading data to predict short-term price movements with a 12% improvement over baseline.",
    image: "/project3.jpg",
    tags: ["TensorFlow", "Pandas", "AWS SageMaker"]
  }
];

const TESTIMONIALS = [
  {
    quote: "Alex didn't just build a model; they architected a solution that fundamentally changed how we understand our user data. Exceptional engineering rigor.",
    author: "Sarah Jenkins",
    role: "VP of Engineering, DataFlow Inc."
  },
  {
    quote: "The NLP pipeline Alex delivered was leaps and bounds beyond what our internal team struggled with for months. A true expert who delivers on promises.",
    author: "Marcus Chen",
    role: "Founder, Insight AI"
  }
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
      scrolled ? "bg-background/80 backdrop-blur-md border-border" : "bg-transparent border-transparent"
    }`}>
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="text-xl font-bold tracking-tighter flex items-center gap-2">
          <Terminal className="w-6 h-6 text-primary" />
          <span>ALEX<span className="text-primary">.AI</span></span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <a key={link.name} href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
              {link.name}
            </a>
          ))}
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all">
            Hire Me
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border px-6 py-4 flex flex-col gap-4 overflow-hidden"
          >
            {NAV_LINKS.map(link => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setMobileOpen(false)}
                className="text-lg font-medium py-2 border-b border-border/50"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden" id="home">
      {/* Background Image with Parallax */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-background/80 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
        <img 
          src="/hero.jpg" 
          alt="Abstract Neural Network" 
          className="w-full h-full object-cover object-center opacity-40 mix-blend-screen"
        />
      </motion.div>

      {/* Decorative Grid */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-mono mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Available for new projects
            </div>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1] mb-6"
          >
            Transforming <span className="text-gradient">Data</span> into <br />
            Artificial <span className="text-gradient">Intelligence.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-2xl text-muted-foreground max-w-2xl mb-10 leading-relaxed font-light"
          >
            I'm Alex Johnson, a freelance AI/ML Engineer specializing in deep learning, 
            computer vision, and NLP. I build robust, scalable intelligence systems that solve real problems.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="flex flex-wrap items-center gap-4"
          >
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 text-lg rounded-none group">
              View Portfolio
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-none border-muted-foreground/30 hover:bg-muted/50">
              Contact Me
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="py-24 relative" id="about">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-sm font-mono text-primary mb-4 tracking-widest uppercase">01. About Me</h2>
            <h3 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Engineer by training. <br/>Visionary by practice.</h3>
            <div className="space-y-6 text-muted-foreground text-lg font-light leading-relaxed">
              <p>
                With over 7 years of dedicated experience in the machine learning ecosystem, I bridge the gap between academic research and production-grade engineering.
              </p>
              <p>
                I don't just train models in Jupyter notebooks. I design scalable architectures, optimize for inference latency, and ensure models maintain performance in the wild. Whether it's a bespoke NLP solution or a high-throughput computer vision pipeline, I deliver end-to-end systems.
              </p>
              <div className="flex gap-6 pt-4">
                <a href="#" className="text-foreground hover:text-primary transition-colors flex items-center gap-2">
                  <Github className="w-6 h-6" /> <span className="font-mono text-sm">GitHub</span>
                </a>
                <a href="#" className="text-foreground hover:text-primary transition-colors flex items-center gap-2">
                  <Linkedin className="w-6 h-6" /> <span className="font-mono text-sm">LinkedIn</span>
                </a>
                <a href="#" className="text-foreground hover:text-primary transition-colors flex items-center gap-2">
                  <Mail className="w-6 h-6" /> <span className="font-mono text-sm">Email</span>
                </a>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="aspect-square bg-card border border-border flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors duration-500" />
              <Network className="w-32 h-32 text-primary/40 group-hover:text-primary transition-colors duration-500 group-hover:scale-110" strokeWidth={1} />
              
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary/50 m-4" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary/50 m-4" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary/50 m-4" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary/50 m-4" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="py-24 bg-card border-y border-border" id="skills">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-sm font-mono text-primary mb-4 tracking-widest uppercase">02. Arsenal</h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight">Technical <span className="text-gradient">Expertise</span></h3>
        </div>

        <div className="flex flex-wrap gap-4">
          {SKILLS.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="px-6 py-3 bg-background border border-border hover:border-primary/50 transition-colors flex items-center gap-3 cursor-default group"
            >
              <Cpu className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="font-mono">{skill.name}</span>
              <span className="text-xs text-muted-foreground ml-2 opacity-0 group-hover:opacity-100 transition-opacity">[{skill.category}]</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="py-24 relative" id="services">
      <div className="container mx-auto px-6">
        <div className="mb-16 md:text-center max-w-3xl mx-auto">
          <h2 className="text-sm font-mono text-primary mb-4 tracking-widest uppercase">03. Capabilities</h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Specialized Solutions</h3>
          <p className="text-lg text-muted-foreground font-light">From conceptualization to production deployment, I provide comprehensive consulting and engineering services.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="h-full bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-colors rounded-none">
                <CardHeader>
                  <div className="mb-4 bg-background w-16 h-16 flex items-center justify-center border border-border">
                    {service.icon}
                  </div>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground font-light leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section className="py-32 relative bg-background" id="portfolio">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-sm font-mono text-primary mb-4 tracking-widest uppercase">04. Selected Works</h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight">Systems in Production</h3>
        </div>

        <div className="space-y-24">
          {PROJECTS.map((project, i) => (
            <motion.div 
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className={`flex flex-col ${i % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-16 items-center`}
            >
              {/* Project Image */}
              <div className="w-full md:w-1/2 relative group">
                <div className="absolute inset-0 bg-primary/20 translate-x-4 translate-y-4 -z-10 transition-transform group-hover:translate-x-2 group-hover:translate-y-2" />
                <div className="relative aspect-[4/3] overflow-hidden border border-border bg-card">
                  <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10 group-hover:opacity-0 transition-opacity duration-500" />
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 800 600" fill="%230a0a0c"><rect width="800" height="600" fill="%230a0a0c"/><path d="M400 300l-100-50v100zm0 0l100-50v100z" stroke="%2300e5ff" stroke-width="2" fill="none"/></svg>';
                    }}
                  />
                </div>
              </div>

              {/* Project Info */}
              <div className="w-full md:w-1/2 space-y-6">
                <p className="font-mono text-primary text-sm tracking-wider uppercase">{project.category}</p>
                <h4 className="text-3xl md:text-4xl font-bold">{project.title}</h4>
                <p className="text-muted-foreground text-lg font-light leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-mono px-3 py-1 bg-card border border-border text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-24 bg-card border-y border-border relative overflow-hidden" id="testimonials">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[100px] pointer-events-none rounded-full" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-16 md:text-center">
          <h2 className="text-sm font-mono text-primary mb-4 tracking-widest uppercase">05. Testimonials</h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight">Client Perspectives</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
            >
              <Card className="h-full bg-background border-border rounded-none p-8 relative">
                <span className="absolute top-4 left-4 text-6xl text-primary/10 font-serif leading-none">"</span>
                <p className="text-lg text-muted-foreground font-light leading-relaxed mb-8 relative z-10 pt-4">
                  {testimonial.quote}
                </p>
                <div className="mt-auto">
                  <p className="font-bold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-primary font-mono mt-1">{testimonial.role}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Transmission successful",
        description: "Your message has been received. I'll respond shortly.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section className="py-32 relative" id="contact">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 text-center">
            <h2 className="text-sm font-mono text-primary mb-4 tracking-widest uppercase">06. Next Steps</h2>
            <h3 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Initialize <span className="text-gradient">Connection</span></h3>
            <p className="text-lg text-muted-foreground font-light max-w-2xl mx-auto">
              Have a dataset that needs structure? A model that needs deploying? Or a vision that needs engineering? Let's discuss your technical requirements.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="bg-card/50 backdrop-blur border-border p-6 md:p-10 rounded-none">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-mono text-muted-foreground uppercase tracking-wider">Name</label>
                    <Input required placeholder="Alan Turing" className="bg-background border-border h-12 rounded-none focus-visible:ring-primary focus-visible:ring-1 focus-visible:ring-offset-0" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-mono text-muted-foreground uppercase tracking-wider">Email</label>
                    <Input required type="email" placeholder="alan@enigma.com" className="bg-background border-border h-12 rounded-none focus-visible:ring-primary focus-visible:ring-1 focus-visible:ring-offset-0" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-mono text-muted-foreground uppercase tracking-wider">Parameters / Message</label>
                  <Textarea required placeholder="Describe your project requirements..." className="bg-background border-border min-h-[150px] resize-none rounded-none focus-visible:ring-primary focus-visible:ring-1 focus-visible:ring-offset-0" />
                </div>
                <Button disabled={loading} type="submit" className="w-full h-14 rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-lg group">
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="animate-spin h-5 w-5 border-2 border-primary-foreground border-t-transparent rounded-full" />
                      Processing...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Send Transmission <Send className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                    </span>
                  )}
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-8 border-t border-border bg-background">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-muted-foreground text-sm font-mono flex items-center gap-2">
          <Terminal className="w-4 h-4 text-primary" />
          <span>© {new Date().getFullYear()} Alex Johnson. All systems operational.</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Github className="w-5 h-5" />
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Portfolio />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;
