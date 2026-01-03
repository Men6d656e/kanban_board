import { Card } from "@/components/ui/card";
import React from "react";
import ProjectsAreaHeader from "./project-area-header";
import ProjectsAreaBoards from "./project-area-board";

const ProjectsArea = () => {
  return (
    <Card className="shadow-none p-7 rounded-3xl px-7 flex flex-col gap-8">
      <ProjectsAreaHeader />
      <ProjectsAreaBoards />
    </Card>
  );
};

export default ProjectsArea;
