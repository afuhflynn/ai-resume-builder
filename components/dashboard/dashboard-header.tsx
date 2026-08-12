import { SidebarTrigger } from "@/components/ui/sidebar";
import { UserButton } from "../user-button";

export const DashboardHeader = () => {
  return (
    <div className="flex items-center justify-between p-4 border-b bg-card sticky top-0 z-30 md:py-5">
      <SidebarTrigger />
      <UserButton />
    </div>
  );
};
