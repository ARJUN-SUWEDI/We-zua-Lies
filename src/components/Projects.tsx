import { ProjectCard, Project } from "./ProjectCard";

const projects: Project[] = [
  {
    title: "Project One",
    description:
      "A full-stack web application built with the MERN stack. Features user authentication, a RESTful API, and a responsive front-end.",
    image: "https://placehold.co/600x400/2E2E3A/FFFFFF?text=Project+One",
    tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    github: "#",
    live: "#",
  },
  {
    title: "Project Two",
    description:
      "A machine learning model that predicts customer churn. Built with Python, Scikit-learn, and deployed with Flask.",
    image: "https://placehold.co/600x400/2E2E3A/FFFFFF?text=Project+Two",
    tags: ["Python", "Machine Learning", "Scikit-learn", "Flask"],
    github: "#",
    live: "#",
  },
  {
    title: "Project Three",
    description:
      "A DevOps pipeline for a microservices application. Implemented with Docker, Kubernetes, and Jenkins.",
    image: "https://placehold.co/600x400/2E2E3A/FFFFFF?text=Project+Three",
    tags: ["Docker", "Kubernetes", "Jenkins", "CI/CD"],
    github: "#",
    live: "#",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          My Work
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
} 