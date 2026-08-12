"use client";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  CreditCard,
  FileText,
  LayoutDashboard,
  Settings,
  Sparkles,
} from "lucide-react";
import { DashboardSidebarFooter } from "./sidebar-footer";
import Link from "next/link";

export const DashboardSidebar = () => {
  const pathname = usePathname();

  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "My Resumes", href: "/resumes", icon: FileText },
    { name: "Job Tracker", href: "/jobs", icon: Briefcase },
    { name: "Cover Letters", href: "/cover-letter", icon: Sparkles },
    { name: "Billing", href: "/billing", icon: CreditCard },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <Sidebar className="border-r bg-background">
      <SidebarContent className="flex flex-col h-full">
        <SidebarHeader>
          <Link
            className="p-6 flex items-center gap-2 font-bold text-2xl text-primary"
            href={"/"}
          >
            <FileText className="h-8 w-8" />
            <span>Resumi</span>
          </Link>
        </SidebarHeader>

        <SidebarMenu className="flex-1 px-4 space-y-1 overflow-y-auto">
          {navigation.map((item) => {
            const isActive =
              pathname === item.href || pathname?.startsWith(item.href + "/");
            return (
              <Link key={item.name} href={item.href}>
                <SidebarMenuItem>
                  <span
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.name}
                  </span>
                </SidebarMenuItem>
              </Link>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
      <DashboardSidebarFooter />
    </Sidebar>
  );
};
