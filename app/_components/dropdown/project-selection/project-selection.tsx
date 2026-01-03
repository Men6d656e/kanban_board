"use client";
import { AppWindow, LucideIcon, Smartphone } from "lucide-react";
import { JSX, useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import ProjectCommandItems from "./project-command-items";

export type Project = {
  id: string;
  name: string;
  icon: LucideIcon;
  createdAt: Date;
  tasks: string[];
};

export const projects: Project[] = [
  {
    id: "1",
    name: "Web App",
    icon: AppWindow,
    createdAt: new Date(),
    tasks: [],
  },
  {
    id: "2",
    name: "Mobile App",
    icon: Smartphone,
    createdAt: new Date(),
    tasks: [],
  },
];

const ProjectSelectionDropdown = () => {
  // selected project state of type project
  const [selectedProject, setSelectedProject] = useState<Project>(projects[0]);
  console.log(selectedProject);
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant={"ghost"}
          className="w-full flex justify-between py-9 rounded-xl bg-accent cursor-pointer"
        >
          {/* show the name of selected project state */}
          <div className="flex items-start flex-col text-[16px] gap-1">
            <p className="text-[13px] text-accent-foreground">PROJECT</p>
            <p className="font-bold">{selectedProject.name}</p>
          </div>
          <div className="size-10 bg-primary rounded-full flex items-center justify-center text-2xl text-white">
            {/* render the icon of selected project state */}
            <selectedProject.icon />
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="p-2 poppins rounded-xl">
        <ProjectCommandItems
          selectedProject={selectedProject}
          setSelectedProject={setSelectedProject}
        />
      </PopoverContent>
    </Popover>
  );
};

export default ProjectSelectionDropdown;
