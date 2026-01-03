"use client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ArrowDownZA, ArrowUpAZ, MoveDown, MoveUp } from "lucide-react";
import React, { useState } from "react";

const options = ["A-Z", "Z-A"];

const SortingDropDown = () => {
  const [selectedOptions, setSetselectedOptions] = useState("A-Z");
  return (
    <DropdownMenu>
      {/* trigger button */}
      <DropdownMenuTrigger asChild>
        <Button variant={"ghost"}>
          <span className="font-medium text-sm">{selectedOptions}</span>
          {/* optional rendring of the icons on the selected options state */}
          {selectedOptions === "A-Z" ? (
            <MoveUp className="text-sm" size={10}/>
          ) : (
            <MoveDown className="text-sm" size={10}/>
          )}
        </Button>
      </DropdownMenuTrigger>
      {/* Dropdown content options */}
      <DropdownMenuContent className="w-20 poppins">
        {options.map((option, index) => (
          <DropdownMenuCheckboxItem
            key={index}
            className="h-9"
            // the check will be based on the condition of the selected options tate is equal to the options in the array
            checked={selectedOptions === option}
            // when the user clicks on the options, update the selected options state with items clicked
            onCheckedChange={() => setSetselectedOptions(option)}
          >
            {option}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
      {/*  */}
    </DropdownMenu>
  );
};

export default SortingDropDown;
