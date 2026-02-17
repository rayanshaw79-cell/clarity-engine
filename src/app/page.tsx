'use client';

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="px-6 h-16 flex items-center border-b bg-background/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="font-bold text-xl tracking-tight">Clarity Engine</div>
        <div className="ml-auto flex gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Sign In</Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard">Get Started</Link>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20 bg-grid-slate-50 dark:bg-grid-slate-900/[0.04]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl space-y-6"
        >
          <div className="inline-block px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-4">
            Structured Career Reasoning
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight lg:text-7xl">
            Turn Career Ambiguity into <span className="text-primary">Execution</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Not a chatbot. A constraint-based reasoning engine that extracts your professional DNA, forces strategic trade-offs, and architects a 90-day execution protocol.
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="pt-8 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button size="lg" className="h-12 px-8 text-lg" asChild>
              <Link href="/dashboard">Start Analysis</Link>
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 text-lg" asChild>
              <a href="#manifesto">Read the Manifesto</a>
            </Button>
          </motion.div>
        </motion.div>

        {/* Features / Architecture */}
        <div id="manifesto" className="grid md:grid-cols-3 gap-8 mt-24 max-w-6xl w-full text-left scroll-mt-8">
          <FeatureCard
            delay={0.4}
            title="Identity Extraction"
            description="We don't just read your resume. We extract recurring behavioral patterns and classify your professional archetype."
          />
          <FeatureCard
            delay={0.5}
            title="Constraint-Based Decisions"
            description="Ideas are cheap. We force you to choose between 3 strategic paths based on your actual risk, time, and capital constraints."
          />
          <FeatureCard
            delay={0.6}
            title="Workflow Architecture"
            description="No vague advice. Receive a locked 90-day execution protocol with a strict 3-tool limit and daily behavioral rules."
          />
        </div>
      </main>

      <footer className="py-6 text-center text-sm text-muted-foreground border-t">
        &copy; {new Date().getFullYear()} Clarity Engine. AI-Orchestrated Decision Support.
      </footer>
    </div>
  );
}

function FeatureCard({ title, description, delay }: { title: string, description: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="p-6 rounded-2xl border bg-card text-card-foreground shadow-sm"
    >
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </motion.div>
  )
}
