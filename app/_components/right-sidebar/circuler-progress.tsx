import { CircularProgressbar } from "react-circular-progressbar";

const CirculerProgress = () => {
  const percentage = 66;
  const primaryColor = "#DD0000";
  return (
    <CircularProgressbar
      className="text-primary size-52 my-10 mx-auto"
      value={percentage}
      styles={{
        path: {
          stroke: primaryColor,
          strokeLinecap: "round",
          transition: "stroke-dashofset 0.5s ease 0s",
        },
        trail: {
          stroke: "#e2e8f0",
        },
        text: {
          fill: primaryColor,
          fontSize: "16px",
          fontWeight: "bold",
          dominantBaseline: "middle",
          textAnchor: "middle",
        },
      }}
      text={`${percentage}%`}
    />
  );
};

export default CirculerProgress;
