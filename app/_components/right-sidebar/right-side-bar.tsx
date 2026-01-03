import { Card } from "@/components/ui/card";
import TaskStatus from "./task-status";
import CirculerProgress from "./circuler-progress";
import ProjectSelectionDropdown from "../dropdown/project-selection/project-selection";

const RightSidebar = () => {
  return (
    <Card className="shadow-none p-6 rounded-3xl max-h-160">
        <div className="flex flex-col gap-0">
            <ProjectSelectionDropdown/>
            <CirculerProgress/>
            <TaskStatus />
        </div>
    </Card>
  )
};

export default RightSidebar;
