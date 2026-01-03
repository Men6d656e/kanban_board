import { Button } from "@/components/ui/button";
import React from "react";
import { ArrowUpDown } from "lucide-react";
import SortingDropDown from "../../dropdown/sorting-drop-down";

const ProjectsAreaHeader = () => {
  return (
    <div className="flex justify-between items-center">
      <div className="flex gap-3 items-center">
        <span className="text-2xl font-bold">Projects</span>
        {/* All Projects dialog */}
      </div>
      {/* soring label, icon and drop down */}
      <div className="flex items-center gap-2">
        {/* sort label and icon */}
        <div className="flex items-center gap-1">
          {/* TODO ICON */}
          <ArrowUpDown className="text-sm" size={16} />
          <span className="">Sort</span>
        </div>

        {/* sorting drop down */}
        <SortingDropDown />
        {/* button to add a new task */}
        <Button className="rounded-3xl px-4">Add Task</Button>
      </div>
    </div>
  );
};

export default ProjectsAreaHeader;
