"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"; // This component doesn't exist yet, we'll create it.
import { Textarea } from "@/components/ui/textarea"; // This component doesn't exist yet, we'll create it.
import { Send, Download } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Get In Touch
        </h2>
        <div className="max-w-xl mx-auto">
          <form
            // Replace with your form handling logic (e.g., EmailJS)
            onSubmit={(e) => e.preventDefault()}
            className="space-y-6"
          >
            <Input type="text" placeholder="Your Name" required />
            <Input type="email" placeholder="Your Email" required />
            <Textarea placeholder="Your Message" required />
            <div className="flex flex-col sm:flex-row gap-4">
              <Button type="submit" size="lg" className="flex-grow">
                Send Message
                <Send className="ml-2 h-5 w-5" />
              </Button>
              <a href="/resume.pdf" download>
                <Button type="button" variant="outline" size="lg" className="w-full">
                  Download CV
                  <Download className="ml-2 h-5 w-5" />
                </Button>
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
} 