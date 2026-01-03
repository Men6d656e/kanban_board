import { useTheme } from "next-themes";
import SingleTask from "./single-task";

export type Board = {
  name: string;
  createdAt: Date;
  tasks: string[];
};

const SingleBoard = ({ board }: { board: Board }) => {
  // destracting the board prop
  const { name: boardName, tasks } = board;
  // theme hook
  const { theme } = useTheme();
  // storing the task number
  const numberTaska = tasks.length;
  // const bgColor = theme === "dark" ? "bg-secondary" : "bg-secondary";

  return (
    <div className="w-full h-full border p-4 rounded-2xl">
      {/* board header */}
      <div className={`flex justify-between p-4 rounded-lg items-center bg-accent`}>
        {/* header name */}
        <span className="font-medium text-md">{boardName}</span>
        <div className="size-6 rounded-full bg-primary text-white flex items-center justify-center">
          <span className="text-sm mt-0.5">{numberTaska}</span>
        </div>
      </div>
      {/* task container */}
      <div className="mt-7 space-y-4">
        {[1,2].map((index=>(
          <SingleTask key={index} />
        )))}
      </div>
    </div>
  );
};

export default SingleBoard;
