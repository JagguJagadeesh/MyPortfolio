import FeaturedProject from "./FeaturedProject.jsx";
import ProjectCard from "./ProjectCard.jsx";
import { clientProjects } from "../../data/projects.js";
import Section from "../layout/Section.jsx";

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Things I've built"
      description="FocusMate is my featured personal project. Everything below is client work or a preview build — each card shows its own status."
      headingId="projects-heading"
    >
      <div className="space-y-10">
        <FeaturedProject />
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          {clientProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </Section>
  );
}
