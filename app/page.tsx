"use client";
import Navbar from "@/components/nav-var";
import { useTheme } from "next-themes";
import ProjectsArea from "./_components/project-are/project-area";
import RightSidebar from "./_components/right-sidebar/right-side-bar";

const Home = () => {
  const { theme } = useTheme();
  const bgColor = theme === "dark" ? "bg-secondary" : "bg-secondary";
  return (
    <div className={`${bgColor} border min-h-screen w-full`}>
      <Navbar />
      <div className="grid grid-cols-[3fr_1fr] px-6 mt-8 poppins gap-4">
        <ProjectsArea />
        <RightSidebar />
      </div>
    </div>
  );
};

export default Home;
