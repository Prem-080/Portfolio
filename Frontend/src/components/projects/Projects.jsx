
import React from "react";
import { Divider, ProjectCard } from "../index";
import { projects } from "./projectDetails.js";

function Projects() {
  return (
    <>
      <div
        id="projects"
        className="w-full min-h-full relative text-muted-foreground p-8 lg:p-12 lg:pt-18"
      >
        <div>
          <span className="text-primary font-mono tracking-widest">
            $ ls <span className="text-foreground">projects/</span>
            <span className="cursor animate-pulse">_</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 max-w-6xl mx-auto pt-8 lg:pt-10 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
      <Divider />
    </>
  );
}

export default Projects;
