"use client";
import SearchBar from "./search-bar";
import { ModeToggle } from "./theme-toogle";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import AppLogo from "./AppLogo";

const Navbar = () => {
  return (
    <div className="poppins p-6 flex justify-between items-center">
      <div className="flex items-center gap-16">
        <AppLogo />
        <SearchBar />
      </div>
      <div className="flex items-center justify-center gap-5">
        <ModeToggle />
        <Separator
          orientation="vertical"
          className="h-5 w-0.5 bg-gray-500 my-auto"
        />
        {/* create projectname button */}
        <Button className="rounded-3xl h-10 shadow-md">Add New Project</Button>
        {/* project dialog */}
      </div>
    </div>
  );
};

export default Navbar;
