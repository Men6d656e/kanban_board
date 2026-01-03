import { Card } from "@/components/ui/card";
import React from "react";
import ProjectsAreaBoards from "./project-area-task-board/project-area-board";
import ProjectsAreaHeader from "./project-area-header/project-area-header";

const ProjectsArea = () => {
  return (
    <Card className="shadow-none p-7 rounded-3xl px-7 flex flex-col gap-8">
      <ProjectsAreaHeader />
      <ProjectsAreaBoards />
    </Card>
  );
};

export default ProjectsArea;
