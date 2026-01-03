import React from "react";
import { Project, projects } from "./project-selection";
import { CommandItem } from "@/components/ui/command";
import { Check } from "lucide-react";

const SingleProjectCommandItem = ({
  project,
  onSelectedItem,
  isSelected,
}: {
  project: Project;
  isSelected: boolean;
  onSelectedItem: (project: Project) => void;
}) => {
  // Destructure the project
  const { name: projectName, tasks, icon: ProjectIcon } = project;
  return (
    <CommandItem
      value={projectName}
      onSelect={(value: string) => {
        const findProject = projects.find((proj) => proj.name === value);
        // if its not undefined , use the onSelctedItem function toupdate the parent component
        // function which is onselectedProject
        if (findProject) {
          onSelectedItem(findProject);
        }
      }}
      className="cursor-pointer hover:bg-accent rounded-lg p-2"
    >
      <div className="flex items-center justify-between w-full">
        {/* Container for project icon and name */}
        <div className="flex items-center gap-3">
          {/* Project icon */}
          <div className="size-8 flex items-center justify-center rounded-md text-primary border border-primary">
            <ProjectIcon />
          </div>
          {/* Project name and tasks number */}
          <div className="flex flex-col">
            <span className="font-medium">{projectName}</span>
            <span className="text-[12px]">{tasks.length} Tasks</span>
          </div>
        </div>

        {/* check for selected project */}
        {isSelected && (
          <div className="text-primary">
            <Check size={12} />
          </div>
        )}
      </div>
    </CommandItem>
  );
};

export default SingleProjectCommandItem;
