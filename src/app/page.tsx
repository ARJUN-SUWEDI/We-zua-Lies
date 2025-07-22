"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Twitter } from "lucide-react";
import Image from "next/image";
import { Projects } from "@/components/Projects";
import { Achievements } from "@/components/Achievements";
import { ReadingList } from "@/components/ReadingList";
import { Education } from "@/components/Education";
import { JourneyTimeline } from "@/components/JourneyTimeline";
import { Interests } from "@/components/Interests";
import { Socials } from "@/components/Socials";
import { Contact } from "@/components/Contact";
import Link from 'next/link';

export default function Home() {
  const FADE_DOWN_ANIMATION_VARIANTS = {
    hidden: { opacity: 0, y: -10 },
    show: { opacity: 1, y: 0, transition: { type: "spring" } },
  };

  return (
    <>
    <motion.section
      className="container mx-auto px-4 min-h-screen flex flex-col items-center justify-center text-center"
      initial="hidden"
      animate="show"
      viewport={{ once: true }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.15,
          },
        },
      }}
    >
      <motion.div
        variants={FADE_DOWN_ANIMATION_VARIANTS}
        className="relative w-32 h-32 rounded-full overflow-hidden mb-4 border-2 border-primary"
      >
        <Image
          src="/avatar.jpg" // Replace with your avatar image
          alt="Your Name"
          layout="fill"
          objectFit="cover"
        />
      </motion.div>
      <motion.h1
        variants={FADE_DOWN_ANIMATION_VARIANTS}
        className="text-4xl md:text-6xl font-bold tracking-tight mb-4"
      >
        Arjun Singh
      </motion.h1>
      <motion.p
        variants={FADE_DOWN_ANIMATION_VARIANTS}
        className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-6"
      >
        A passionate developer building modern, responsive, and performant web applications.
      </motion.p>
      <motion.div
        variants={FADE_DOWN_ANIMATION_VARIANTS}
        className="flex flex-wrap items-center justify-center gap-2 mb-8"
      >
        <span className="bg-secondary text-secondary-foreground text-sm font-medium px-3 py-1 rounded-full">MERN Stack</span>
        <span className="bg-secondary text-secondary-foreground text-sm font-medium px-3 py-1 rounded-full">DevOps</span>
        <span className="bg-secondary text-secondary-foreground text-sm font-medium px-3 py-1 rounded-full">Machine Learning</span>
        <span className="bg-secondary text-secondary-foreground text-sm font-medium px-3 py-1 rounded-full">Next.js</span>
      </motion.div>
      <motion.div
        variants={FADE_DOWN_ANIMATION_VARIANTS}
        className="flex flex-col sm:flex-row items-center gap-4"
      >
        <Button size="lg">
          Explore My Work
          <ArrowDown className="ml-2 h-5 w-5" />
        </Button>
        <Button size="lg" variant="outline">
          Download CV
        </Button>
      </motion.div>
      <motion.div
        variants={FADE_DOWN_ANIMATION_VARIANTS}
        className="mt-8 flex items-center gap-6"
      >
        <div className="mt-8 flex items-center gap-6">
          <a href="/blog" className="text-muted-foreground hover:text-primary transition-colors">
            <button className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 rounded-md">
              Read My Blog
            </button>
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <Github className="h-6 w-6" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <Linkedin className="h-6 w-6" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <Twitter className="h-6 w-6" />
          </a>
        </div>
      </motion.div>
    </motion.section>
    <Projects />
    <Achievements />
    <ReadingList />
    <Education />
    <JourneyTimeline />
    <Interests />
    <Socials />
    <Contact />
    </>
  );
}
