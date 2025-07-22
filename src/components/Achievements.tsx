import { Medal, Trophy } from "lucide-react";

type Achievement = {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  date: string;
  description: string;
};

const achievements: Achievement[] = [
  {
    icon: <Trophy className="h-8 w-8 text-primary" />,
    title: "1st Place - Hackathon XYZ",
    subtitle: "Lead Developer",
    date: "Oct 2023",
    description: "Developed a full-stack application in 24 hours that solves a real-world problem in the healthcare industry.",
  },
  {
    icon: <Medal className="h-8 w-8 text-primary" />,
    title: "Best UI/UX Award - Design Challenge",
    subtitle: "UI/UX Designer",
    date: "Jun 2023",
    description: "Designed a mobile application prototype that focuses on user-centric design principles and accessibility.",
  },
  {
    icon: <Trophy className="h-8 w-8 text-primary" />,
    title: "2nd Place - National Coding Contest",
    subtitle: "Participant",
    date: "Jan 2023",
    description: "Solved a series of complex algorithmic problems under time constraints.",
  },
];

export function Achievements() {
  return (
    <section id="achievements" className="bg-secondary py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Hackathons & Achievements
        </h2>
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-border"></div>

          {achievements.map((item, index) => (
            <div
              key={item.title}
              className={`relative mb-12 flex w-full items-center ${
                index % 2 === 0 ? "justify-start" : "justify-end"
              }`}
            >
              <div
                className={`w-1/2 ${
                  index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"
                }`}
              >
                <div className="p-6 bg-card rounded-lg shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-lg font-bold">{item.title}</div>
                    <div className="hidden sm:block">{item.icon}</div>
                  </div>
                  <div className="text-sm font-semibold text-muted-foreground mb-1">
                    {item.subtitle}
                  </div>
                  <div className="text-xs text-muted-foreground mb-3">
                    {item.date}
                  </div>
                  <p className="text-sm">{item.description}</p>
                </div>
              </div>
              {/* Timeline Dot */}
              <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-card"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
} 