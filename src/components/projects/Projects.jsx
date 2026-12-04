import FeaturedProject from "./FeaturedProject.jsx";
import ProjectCard from "./ProjectCard.jsx";
import { clientProjects } from "../../data/projects.js";
import Section from "../layout/Section.jsx";

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Things I've shipped"
      description="FocusMate is my featured personal project. Everything else below is client work or a preview build — each card shows its own status."
      headingId="projects-heading"
    >
      <div className="flex flex-col gap-12">
        <FeaturedProject />

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {clientProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </Section>
  );
}
