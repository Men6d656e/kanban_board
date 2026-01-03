import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowUp } from "lucide-react";
import TaskDropDown from "../../dropdown/task-drop-down";

const SingleTask = () => {
  return (
    <Card className="shadow-none">
      {/* single task header */}
      <CardHeader className="p-4">
        <div className="flex justify-between items-center">
          {/* Priority container */}
          <div className="p-1 py-1 bg-primary/15 rounded-3xl px-2 pr-4 font-medium text-primary flex items-center gap-1 text-sm">
            {/* priority icon */}
            <ArrowUp />
            {/* priority */}
            <span className="text-[12px]">Low</span>
          </div>
          {/* more options drop down */}
          <TaskDropDown />
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 mt-1">
        <span className="font-bold text-lg">Copy writting content</span>
        <span className="text-sm text-gray-600">
          Create content for a client today every day
        </span>
      </CardContent>
    </Card>
  );
};

export default SingleTask;
