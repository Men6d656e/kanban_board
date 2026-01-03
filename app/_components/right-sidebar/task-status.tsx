import { Separator } from "@/components/ui/separator";

type TaskCard = {
  label: string;
  value: number;
};

const TaskStatus = () => {
  const statisticCards: TaskCard[] = [
    { label: "total", value: 23 },
    { label: "in progress", value: 231 },
    { label: "waiting", value: 342 },
    { label: "completed", value: 212 },
  ];
  return (
    <div className="flex flex-col gap-2">
      {/* tasks label */}
      <span className="font-bold text-xl">Tasks</span>
      {/* mapping the array */}
      <span className="grid grid-cols-2 gap-3 mt-3">
        {statisticCards.map((startCard, index) => (
          <SingleCard key={index} startCard={startCard} />
        ))}
      </span>
    </div>
  );
};

export default TaskStatus;

const SingleCard = ({ startCard }: { startCard: TaskCard }) => {
  return (
    <div className="p-3 bg-accent rounded-xl">
      {/* label of each stat card */}
      <span className="text-[12px]">{startCard.label.toUpperCase()}</span>
      {/* Vertical line and the number value */}
      <div className="flex gap-2 mt-1 items-center ">
        <Separator
          className="w-1 h-4 bg-primary my-auto px-0.5"
          orientation={"vertical"}
        />
        <span className="font-bold text-lg">{startCard.value}</span>
      </div>
    </div>
  );
};
