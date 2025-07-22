import { GraduationCap, Award } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type EducationItem = {
  icon: React.ReactNode;
  title: string;
  institution: string;
  date: string;
  description: string;
};

const education: EducationItem[] = [
  {
    icon: <GraduationCap className="h-8 w-8 text-primary" />,
    title: "Bachelor of Science in Computer Science",
    institution: "University of Technology",
    date: "2019 - 2023",
    description: "Focused on software engineering, algorithms, and data structures. Completed a final year project on machine learning.",
  },
  {
    icon: <Award className="h-8 w-8 text-primary" />,
    title: "Certified Next.js Developer",
    institution: "Vercel",
    date: "2023",
    description: "Completed an in-depth certification on building modern web applications with Next.js.",
  },
  {
    icon: <Award className="h-8 w-8 text-primary" />,
    title: "Cloud Practitioner",
    institution: "Amazon Web Services",
    date: "2022",
    description: "Demonstrated knowledge of core AWS services, uses, and basic AWS architecture best practices.",
  },
];

export function Education() {
  return (
    <section id="education" className="py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Education & Certifications
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {education.map((item) => (
            <Card key={item.title}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-grow">
                    <CardTitle>{item.title}</CardTitle>
                    <p className="text-sm font-semibold text-muted-foreground mt-1">
                      {item.institution}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {item.date}
                    </p>
                  </div>
                  {item.icon}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
} 