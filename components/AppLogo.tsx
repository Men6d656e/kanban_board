"use client";
import { SquareKanban } from "lucide-react";

const AppLogo = () => {
  return (
    <div className="flex items-center gap-2">
      {/* logo */}
      <div className="bg-primary size-10 text-lg text-white rounded-xl flex justify-center items-center">
        <SquareKanban />
      </div>
      {/* container for the name */}
      <div className="flex gap-1 items-center text-xl">
        <span className="text-xl font-bold">KanBan</span>
      </div>
    </div>
  );
};

export default AppLogo;
