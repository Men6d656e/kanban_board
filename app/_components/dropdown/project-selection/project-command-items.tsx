import React, { Dispatch, SetStateAction } from "react";
import { Project, projects } from "./project-selection";

import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandList,
} from "@/components/ui/command";
import SingleProjectCommandItem from "./single-project-item";

const ProjectCommandItems = ({
  setSelectedProject,
  selectedProject,
}: {
  setSelectedProject: Dispatch<SetStateAction<Project>>;
  selectedProject: Project;
}) => {
  const handleProjectSelect = (project: Project) => {
    setSelectedProject(project);
  };
  return (
    <Command>
      <CommandInput placeholder="Search a project...."/>
        <CommandList className="my-3">
          <CommandEmpty>No results found.</CommandEmpty>
        </CommandList>
        {/* map through each project array and call it the singleProject command item and pass the props */}
        <div className="flex flex-col gap-3">
          {projects.map((project, index) => (
            <SingleProjectCommandItem
              project={project}
              key={index}
              onSelectedItem={handleProjectSelect}
              isSelected={selectedProject.name === project.name}
            />
          ))}
        </div>
    </Command>
  );
};

export default ProjectCommandItems;
