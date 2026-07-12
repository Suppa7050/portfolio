"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ModeToggle } from "@/components/mode-toggle";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Mail, ExternalLink, Download, Code2, Database, Terminal, Cpu, Layout, Server, Sparkles, Zap, Wrench, Microscope, BookOpen } from "lucide-react";
import { FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";
import Link from "next/link";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold text-xl tracking-tight">Suppa.</span>
          <div className="hidden md:flex space-x-6 text-sm font-medium text-muted-foreground">
            <Link href="#philosophy" className="hover:text-foreground transition-colors">Philosophy</Link>
            <Link href="#case-studies" className="hover:text-foreground transition-colors">Case Studies</Link>
            <Link href="#experiments" className="hover:text-foreground transition-colors">Experiments</Link>
            <Link href="#now" className="hover:text-foreground transition-colors">Now</Link>
          </div>
          <div className="flex items-center gap-4">
            <ModeToggle />
            <Link href="/resume.pdf" target="_blank" className={buttonVariants({ variant: "outline", size: "sm" })}>
              <Download className="w-4 h-4 mr-2" /> Resume
            </Link>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-6 pt-32 pb-16 space-y-32">
        {/* Hero Section */}
        <motion.section 
          id="hero"
          className="min-h-[70vh] flex flex-col justify-center max-w-4xl"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-6 flex items-center gap-4">
            <Avatar className="h-16 w-16 border-2 border-primary/20">
              <AvatarImage src="https://github.com/Suppa7050.png" alt="Dhanunjaya Suppa" />
              <AvatarFallback>DS</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-lg font-medium">Hello, I'm Dhanunjaya Suppa</h2>
              <p className="text-muted-foreground">Software Engineer based in India</p>
            </div>
          </motion.div>
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
            Bridging full-stack engineering with <span className="text-primary">applied AI</span>.
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
            I build scalable web and mobile platforms using the MERN stack, Next.js, and Flutter. With strong backend experience in Node.js, FastAPI, and AWS, I specialize in integrating complex machine learning models—like LLMs and computer vision—into efficient, production-ready systems.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
            <Link href="#case-studies" className={buttonVariants({ size: "lg" })}>View Case Studies</Link>
            <Link href="mailto:dhanunjaysuppa@gmail.com" className={buttonVariants({ size: "lg", variant: "secondary" })}>
              <Mail className="w-4 h-4 mr-2" /> Contact Me
            </Link>
            <div className="flex items-center gap-2 ml-4">
              <Link href="https://github.com/Suppa7050" target="_blank" rel="noreferrer" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full")}>
                <FaGithub className="w-5 h-5" />
                <span className="sr-only">GitHub</span>
              </Link>
              <Link href="https://www.linkedin.com/in/dhanunjaya-suppa/" target="_blank" rel="noreferrer" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full")}>
                <FaLinkedin className="w-5 h-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
              <Link href="https://www.youtube.com/@AI.inTelugu" target="_blank" rel="noreferrer" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full")}>
                <FaYoutube className="w-5 h-5 text-red-500" />
                <span className="sr-only">YouTube</span>
              </Link>
            </div>
          </motion.div>
        </motion.section>

        {/* Engineering Philosophy Section */}
        <motion.section 
          id="philosophy"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="bg-muted/30 p-8 rounded-2xl border border-primary/10"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl font-bold mb-6 flex items-center gap-2">
            <Zap className="w-6 h-6 text-primary" /> My Engineering Philosophy
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8 text-muted-foreground leading-relaxed">
            <motion.div variants={fadeInUp}>
              <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                <Server className="w-4 h-4 text-primary" /> Beyond the API
              </h3>
              <p>
                I don't just consume hosted AI APIs. I actively evaluate, compare, and deploy open-source models locally. Understanding inference frameworks, quantization, and local execution gives me a deeper appreciation of the underlying hardware constraints and system architecture required for AI products.
              </p>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                <Wrench className="w-4 h-4 text-primary" /> Rapid Prototyping & Tinkering
              </h3>
              <p>
                I am a strong believer in building to learn. Whenever a new framework, agentic workflow pattern, or backend paradigm drops, my first instinct is to spin up a local development environment and start tinkering. This curiosity drives my ability to rapidly adapt and turn theoretical ideas into working software.
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* Engineering Case Studies */}
        <motion.section 
          id="case-studies"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="text-3xl font-bold mb-12 flex items-center gap-2">
            <Code2 className="w-6 h-6 text-primary" /> Engineering Case Studies
          </motion.h2>
          
          <div className="space-y-12">
            {/* LLAMASUM */}
            <motion.div variants={fadeInUp}>
              <Card className="flex flex-col bg-card/50 border-primary/10 hover:border-primary/30 transition-colors">
                <CardHeader>
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary">
                      <Database className="w-6 h-6" />
                    </div>
                    <div className="flex gap-2">
                      <Link href="https://github.com/Suppa7050/LLAMA_SUM" target="_blank" className="text-muted-foreground hover:text-primary transition-colors">
                        <FaGithub className="w-5 h-5" />
                      </Link>
                      <Link href="https://llama-sum.vercel.app" target="_blank" className="text-muted-foreground hover:text-primary transition-colors">
                        <ExternalLink className="w-5 h-5" />
                      </Link>
                    </div>
                  </div>
                  <CardTitle className="text-2xl">LLAMASUM</CardTitle>
                  <CardDescription className="text-base mt-2">
                    Production-grade multi-document summarization powered by a fine-tuned LLaMA-2 model.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-foreground">Architecture</h4>
                    <p className="text-muted-foreground text-sm mt-1">
                      A hybrid application consisting of a Vercel-deployed frontend communicating with a Render-hosted Flask backend. The core pipeline utilizes LLaMA-2, heavily optimized using QLoRA for efficient execution within constrained hardware bounds.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Trade-offs & Engineering Decisions</h4>
                    <p className="text-muted-foreground text-sm mt-1">
                      Standard context windows were insufficient for massive document ingestion. Instead of blindly sending text, I implemented recursive chunking and semantic clustering (Cosine Similarity + DBSCAN). This dramatically reduced token usage and improved the final summarization accuracy by only feeding the LLM the most relevant dense clusters.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Lessons Learned</h4>
                    <p className="text-muted-foreground text-sm mt-1">
                      Learned the harsh reality of latency in ML pipelines. Moving from a Colab prototype to a real-time web app required aggressive optimization in how the Flask API handled async requests and chunk processing.
                    </p>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-wrap gap-2 pt-4 border-t">
                  <Badge variant="secondary">LLaMA-2</Badge>
                  <Badge variant="secondary">QLoRA</Badge>
                  <Badge variant="secondary">Flask</Badge>
                  <Badge variant="secondary">DBSCAN</Badge>
                  <Badge variant="secondary">Python</Badge>
                </CardFooter>
              </Card>
            </motion.div>

            {/* Zero Shield */}
            <motion.div variants={fadeInUp}>
              <Card className="flex flex-col bg-card/50 border-primary/10 hover:border-primary/30 transition-colors">
                <CardHeader>
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary">
                      <Cpu className="w-6 h-6" />
                    </div>
                    <div className="flex gap-2">
                      <Link href="https://github.com/Suppa7050/Zero-shield" target="_blank" className="text-muted-foreground hover:text-primary transition-colors">
                        <FaGithub className="w-5 h-5" />
                      </Link>
                      <Link href="https://zero-shield.vercel.app" target="_blank" className="text-muted-foreground hover:text-primary transition-colors">
                        <ExternalLink className="w-5 h-5" />
                      </Link>
                    </div>
                  </div>
                  <CardTitle className="text-2xl">Zero Shield</CardTitle>
                  <CardDescription className="text-base mt-2">
                    Real-time network traffic classification system utilizing ensemble machine learning.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-foreground">Architecture</h4>
                    <p className="text-muted-foreground text-sm mt-1">
                      Decoupled system with a React frontend analyzing network data via a high-performance FastAPI backend. The model layer processes real-time CICFlowMeter data against trained Random Forest and Isolation Forest models.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Trade-offs & Engineering Decisions</h4>
                    <p className="text-muted-foreground text-sm mt-1">
                      Chose FastAPI over Flask or Express due to its native asynchronous support and Pydantic validation, which was critical for parsing complex network packet payloads quickly. Ensemble modeling was chosen to balance the detection of known signatures (Random Forest) with anomaly detection for zero-day threats (Isolation Forest).
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Lessons Learned</h4>
                    <p className="text-muted-foreground text-sm mt-1">
                      Handling streaming network data taught me the importance of data sanitization and strict API typing to prevent backend crashes during unpredictable traffic spikes.
                    </p>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-wrap gap-2 pt-4 border-t">
                  <Badge variant="secondary">FastAPI</Badge>
                  <Badge variant="secondary">React</Badge>
                  <Badge variant="secondary">Random Forest</Badge>
                  <Badge variant="secondary">CICFlowMeter</Badge>
                </CardFooter>
              </Card>
            </motion.div>

            {/* New Spectrum */}
            <motion.div variants={fadeInUp}>
              <Card className="flex flex-col bg-card/50 border-primary/10 hover:border-primary/30 transition-colors">
                <CardHeader>
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary">
                      <Layout className="w-6 h-6" />
                    </div>
                    <div className="flex gap-2">
                      <Link href="https://github.com/Suppa7050/new_spectrum" target="_blank" className="text-muted-foreground hover:text-primary transition-colors">
                        <FaGithub className="w-5 h-5" />
                      </Link>
                    </div>
                  </div>
                  <CardTitle className="text-2xl">New Spectrum</CardTitle>
                  <CardDescription className="text-base mt-2">
                    Scalable MERN-based platform for collaborative problem-solving and solution sharing.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-foreground">Architecture</h4>
                    <p className="text-muted-foreground text-sm mt-1">
                      A classic but robust MERN (MongoDB, Express, React, Node.js) stack implementation. Designed with a clear separation of concerns, utilizing RESTful APIs for client-server communication.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Trade-offs & Engineering Decisions</h4>
                    <p className="text-muted-foreground text-sm mt-1">
                      Opted for MongoDB to allow flexible document schemas for deeply nested discussion threads. I heavily utilized Express middleware for authentication and input validation to keep controller logic clean and testable.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Lessons Learned</h4>
                    <p className="text-muted-foreground text-sm mt-1">
                      Solidified my understanding of state management in React and how to properly index MongoDB collections to ensure queries remain fast as the user base and discussion threads grow.
                    </p>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-wrap gap-2 pt-4 border-t">
                  <Badge variant="secondary">Node.js</Badge>
                  <Badge variant="secondary">Express.js</Badge>
                  <Badge variant="secondary">MongoDB</Badge>
                  <Badge variant="secondary">React</Badge>
                </CardFooter>
              </Card>
            </motion.div>
          </div>
        </motion.section>

        {/* Professional Experience */}
        <motion.section 
          id="experience"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="text-3xl font-bold mb-12 flex items-center gap-2">
            <Terminal className="w-6 h-6 text-primary" /> Professional Experience
          </motion.h2>
          
          <div className="space-y-8 border-l-2 border-primary/20 pl-6 ml-3">
            <motion.div variants={fadeInUp} className="relative">
              <div className="absolute -left-[35px] top-2 h-4 w-4 rounded-full bg-primary ring-4 ring-background" />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                <h3 className="text-xl font-semibold">Software Engineer Intern</h3>
                <span className="text-sm text-muted-foreground font-mono bg-muted px-2 py-1 rounded">Jan 2026 – Present</span>
              </div>
              <p className="text-primary font-medium mb-4">Esethu</p>
              <ul className="space-y-3 text-muted-foreground list-none">
                <li className="flex gap-2">
                  <span className="text-primary mt-1">▹</span>
                  <span>Developed and deployed <strong>GoleSurvey</strong>, a production-ready survey platform using Next.js and FastAPI, handling complex forms and secure backend CAPTCHA validation.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary mt-1">▹</span>
                  <span>Engineered <strong>GoleScan</strong>, an OCR application leveraging Flutter for the mobile client and FastAPI for the processing backend.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary mt-1">▹</span>
                  <span>Built a full-stack Vedic calendar application using Flutter and FastAPI.</span>
                </li>
              </ul>
            </motion.div>

            <motion.div variants={fadeInUp} className="relative">
              <div className="absolute -left-[35px] top-2 h-4 w-4 rounded-full bg-muted border-2 border-primary/20 ring-4 ring-background" />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                <h3 className="text-xl font-semibold">Product Development Intern</h3>
                <span className="text-sm text-muted-foreground font-mono bg-muted px-2 py-1 rounded">Jan 2025 – July 2025</span>
              </div>
              <p className="text-primary font-medium mb-4">Darwinbox</p>
              <ul className="space-y-3 text-muted-foreground list-none">
                <li className="flex gap-2">
                  <span className="text-primary mt-1">▹</span>
                  <span>Designed and built a highly scalable document upload system capable of processing ZIP files up to 1.5GB.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary mt-1">▹</span>
                  <span>Architected the backend pipeline using <strong>AWS S3 + SQS</strong> and Node.js for reliable batch handling, automatic retry logic, and async API integration.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary mt-1">▹</span>
                  <span>Integrated a SCORM course player seamlessly into the company’s core LMS platform.</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.section>

        {/* Experiments & Tinkering */}
        <motion.section 
          id="experiments"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="text-3xl font-bold mb-12 flex items-center gap-2">
            <Microscope className="w-6 h-6 text-primary" /> Experiments & Open-Source Tinkering
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <motion.div variants={fadeInUp}>
              <Card className="h-full bg-card/30 border-primary/5 hover:border-primary/20 transition-all">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex justify-between">
                    What Not To Eat
                    <Link href="https://github.com/Suppa7050/What-not-to-eat" target="_blank" className="text-muted-foreground hover:text-primary">
                      <FaGithub className="w-4 h-4" />
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    A Flutter-based mobile application experiment. Deep-dived into Dart, state management, and mobile UI rendering to build a functional app prototype over a weekend.
                  </p>
                  <Badge variant="outline" className="text-xs">Dart / Flutter</Badge>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="h-full bg-card/30 border-primary/5 hover:border-primary/20 transition-all">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex justify-between">
                    CICFlowMeter Scripting
                    <Link href="https://github.com/Suppa7050/cicflowmeter" target="_blank" className="text-muted-foreground hover:text-primary">
                      <FaGithub className="w-4 h-4" />
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Python scripting and analysis for generating bidirectional flow metrics from packet capture (pcap) files, which later heavily informed the Zero Shield architecture.
                  </p>
                  <Badge variant="outline" className="text-xs">Python</Badge>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="h-full bg-card/30 border-primary/5 hover:border-primary/20 transition-all">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex justify-between">
                    Canteen CMS
                    <Link href="https://github.com/Suppa7050/canteen" target="_blank" className="text-muted-foreground hover:text-primary">
                      <FaGithub className="w-4 h-4" />
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    A JavaScript-heavy exploration into building a canteen management system. Focused on DOM manipulation, vanilla JS performance, and basic full-stack routing concepts.
                  </p>
                  <Badge variant="outline" className="text-xs">JavaScript</Badge>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.section>

        {/* Skills Section */}
        <motion.section 
          id="skills"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="text-3xl font-bold mb-12">Technical Arsenal</motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div variants={fadeInUp} className="space-y-4">
              <h3 className="font-semibold text-primary uppercase tracking-wider text-sm flex items-center gap-2">
                <Server className="w-4 h-4" /> Backend & Cloud
              </h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="default">Node.js</Badge>
                <Badge variant="default">Express.js</Badge>
                <Badge variant="default">FastAPI</Badge>
                <Badge variant="outline">AWS (S3, SQS)</Badge>
                <Badge variant="outline">Docker</Badge>
                <Badge variant="outline">REST APIs</Badge>
                <Badge variant="outline">MongoDB</Badge>
                <Badge variant="outline">MySQL</Badge>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="space-y-4">
              <h3 className="font-semibold text-primary uppercase tracking-wider text-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> AI / Machine Learning
              </h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="default">Local LLMs</Badge>
                <Badge variant="default">LLaMA-2 / QLoRA</Badge>
                <Badge variant="outline">Machine Learning</Badge>
                <Badge variant="outline">RAG</Badge>
                <Badge variant="outline">Computer Vision</Badge>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="space-y-4">
              <h3 className="font-semibold text-primary uppercase tracking-wider text-sm flex items-center gap-2">
                <Layout className="w-4 h-4" /> Frontend
              </h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">React</Badge>
                <Badge variant="outline">Next.js</Badge>
                <Badge variant="outline">Flutter</Badge>
                <Badge variant="outline">Tailwind CSS</Badge>
                <Badge variant="outline">Framer Motion</Badge>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="space-y-4">
              <h3 className="font-semibold text-primary uppercase tracking-wider text-sm flex items-center gap-2">
                <Code2 className="w-4 h-4" /> Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">Python</Badge>
                <Badge variant="outline">JavaScript</Badge>
                <Badge variant="outline">TypeScript</Badge>
                <Badge variant="outline">Dart</Badge>
                <Badge variant="outline">Java</Badge>
                <Badge variant="outline">C++</Badge>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Now Section */}
        <motion.section 
          id="now"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="border-t border-primary/20 pt-16"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl font-bold mb-8 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-primary" /> What I'm Exploring Now
          </motion.h2>
          <motion.div variants={fadeInUp} className="prose prose-invert max-w-3xl text-muted-foreground">
            <p className="text-lg">
              Technology moves fast, and I believe in constantly updating my mental models. Right now, my free time is heavily indexed on:
            </p>
            <ul className="mt-4 space-y-4">
              <li>
                <strong className="text-foreground">Agentic Workflows:</strong> Moving beyond simple chat interfaces into autonomous, multi-step LLM agents that can reason and execute tools using frameworks like LangChain and LlamaIndex.
              </li>
              <li>
                <strong className="text-foreground">Local Inference Ecosystems:</strong> Exploring Ollama, vLLM, and LM Studio to run and evaluate models locally, minimizing reliance on hosted, rate-limited APIs.
              </li>
              <li>
                <strong className="text-foreground">Modern Developer Tooling:</strong> Continuously refining my DX by testing out new bundlers (Turbopack, Vite), code editors (Cursor), and AI-augmented coding practices.
              </li>
              <li>
                <strong className="text-foreground">Teaching AI:</strong> Making Artificial Intelligence simple and accessible to the Telugu-speaking community through my YouTube channel, <a href="https://www.youtube.com/@AI.inTelugu" target="_blank" rel="noreferrer" className="text-primary hover:underline font-medium">AI in Telugu</a>. I cover everything from breaking down core concepts like LLMs and Attention mechanisms, to practical tutorials on AI tools and automation.
              </li>
            </ul>
          </motion.div>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/20 mt-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold mb-6">Let's Connect</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            I'm currently looking for new opportunities. Whether you have a question about my case studies or just want to chat about local LLMs, I'll try my best to get back to you!
          </p>
          <div className="flex justify-center gap-4 mb-12">
            <Link href="mailto:dhanunjaysuppa@gmail.com" className={buttonVariants()}>
              <Mail className="w-4 h-4 mr-2" /> Say Hello
            </Link>
            <Link href="https://leetcode.com/Suppa/" target="_blank" className={buttonVariants({ variant: "outline" })}>
              LeetCode Profile
            </Link>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Dhanunjaya Suppa. Built with Next.js & Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}
