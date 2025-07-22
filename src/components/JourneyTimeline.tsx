import { Rocket, Code, Mic, Clapperboard } from "lucide-react";

type Milestone = {
  icon: React.ReactNode;
  date: string;
  title: string;
  description: string;
};

const milestones: Milestone[] = [
  {
    icon: <Code className="h-6 w-6" />,
    date: "2020",
    title: "Started My Coding Journey",
    description: "Wrote my first 'Hello, World!' program and instantly fell in love with the process of creating something from nothing.",
  },
  {
    icon: <Rocket className="h-6 w-6" />,
    date: "2021",
    title: "Launched My First Project",
    description: "A simple web application that helped me learn the fundamentals of HTML, CSS, and JavaScript. It was a proud moment!",
  },
  {
    icon: <Mic className="h-6 w-6" />,
    date: "2022",
    title: "First Public Speaking Engagement",
    description: "Gave a talk at a local meetup about the power of side projects. It was nerve-wracking but incredibly rewarding.",
  },
  {
    icon: <Clapperboard className="h-6 w-6" />,
    date: "2023",
    title: "Started Creating Video Content",
    description: "Began sharing my knowledge on YouTube, covering topics from web development to machine learning. A new way to learn and teach.",
  },
];

export function JourneyTimeline() {
  return (
    <section id="journey" className="bg-secondary py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          Timeline of My Journey
        </h2>
        <div className="relative max-w-2xl mx-auto">
          <div className="absolute left-3.5 top-0 h-full w-0.5 bg-border"></div>
          {milestones.map((item, index) => (
            <div key={index} className="relative pl-12 pb-12">
              <div className="absolute left-0 top-0 h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                {item.icon}
              </div>
              <p className="text-sm text-muted-foreground mb-1">{item.date}</p>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
} 