import { Chess, Mic, Drama, Users, Heart } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Interest = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

const interests: Interest[] = [
  {
    icon: <Chess className="h-10 w-10 text-primary" />,
    title: "Chess",
    description: "I enjoy the strategic thinking and problem-solving that chess requires. It's a great way to sharpen my mind.",
  },
  {
    icon: <Mic className="h-10 w-10 text-primary" />,
    title: "Public Speaking",
    description: "I'm passionate about sharing my knowledge and ideas with others. I regularly speak at local meetups and conferences.",
  },
  {
    icon: <Drama className="h-10 w-10 text-primary" />,
    title: "Theater",
    description: "I'm a member of a local theater group, where I enjoy acting and directing. It's a fantastic creative outlet.",
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: "Volunteering",
    description: "I believe in giving back to the community. I volunteer my time at a local coding bootcamp for underprivileged youth.",
  },
  {
    icon: <Heart className="h-10 w-10 text-primary" />,
    title: "Sports",
    description: "I'm an avid sports fan and enjoy playing basketball and soccer in my free time. It's a great way to stay active and healthy.",
  },
];

export function Interests() {
  return (
    <section id="interests" className="py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Extracurriculars & Interests
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {interests.map((item) => (
            <Card key={item.title} className="text-center">
              <CardHeader>
                <div className="inline-block bg-secondary p-4 rounded-full mx-auto mb-4">
                  {item.icon}
                </div>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
} 