"use client";

import { FileText, Menu, X } from "lucide-react";
import { Button } from "../ui/button";
import { useState } from "react";

export const MobileNav = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  return (
    <div className="lg:hidden flex items-center justify-between p-4 border-b bg-card">
      <div className="flex items-center gap-2 font-bold text-xl text-primary">
        <FileText className="h-6 w-6" />
        <span>Resumi</span>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        {isSidebarOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <Menu className="h-6 w-6" />
        )}
      </Button>
    </div>
  );
};
