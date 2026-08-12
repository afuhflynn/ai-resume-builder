import { useUser } from "@/hooks";
import { signOut, useSession } from "@/lib/auth-client";
import { useTheme } from "next-themes";
import {
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  ChevronsUpDown,
  Laptop,
  LogOut,
  Moon,
  Settings2,
  Sun,
  UserIcon,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export const DashboardSidebarFooter = () => {
  const { data: session } = useSession();
  const { setTheme, theme } = useTheme();
  const router = useRouter();
  const { data: user } = useUser(session?.user.id!);

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : (user?.email?.slice(0, 2).toUpperCase() ?? "ME");

  const handleSignOut = () => {
    signOut({
      fetchOptions: {
        onRequest() {
          toast.info("Sign out in progress");
        },
        onError() {
          toast.error("Signout failed. Try again");
        },
        onSuccess() {
          toast.success("Signout successful!. See you again next time");
          router.push("/login");
        },
      },
    });
  };

  return (
    <SidebarFooter className="p-3">
      <SidebarMenu>
        {user && (
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="hover:bg-accent focus-visible:ring-0 focus-visible:ring-offset-0"
                >
                  <Avatar className="size-8">
                    <AvatarImage
                      src={user.image ?? undefined}
                      alt={user.name ?? "User"}
                    />
                    <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col space-y-0.5 leading-none text-left">
                    <span className="text-xs font-semibold text-foreground truncate max-w-[120px]">
                      {user.name || "User"}
                    </span>
                    <span className="text-[10px] text-muted-foreground truncate max-w-[120px]">
                      {user.email}
                    </span>
                  </div>
                  <ChevronsUpDown className="ml-auto size-3.5 text-zinc-500" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side="top"
                align="start"
                className="w-56 font-sans"
                forceMount
              >
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <span className="text-xs font-semibold text-foreground leading-none">
                      {user.name}
                    </span>
                    <span className="text-[10px] text-muted-foreground leading-none truncate mt-0.5">
                      {user.email}
                    </span>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild className="cursor-pointer">
                  <Link href="/settings">
                    <Settings2 className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>Settings</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />

                {/* Theme Sub-menu in Sidebar Footer */}
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger className="cursor-pointer">
                    <Sun className="h-4 w-4 mr-2 block dark:hidden text-muted-foreground" />
                    <Moon className="h-4 w-4 mr-2 hidden dark:block text-muted-foreground" />
                    <span>Theme</span>
                  </DropdownMenuSubTrigger>
                  <DropdownMenuPortal>
                    <DropdownMenuSubContent>
                      <DropdownMenuItem
                        onClick={() => setTheme("light")}
                        className="cursor-pointer flex items-center justify-between"
                      >
                        <div className="flex items-center">
                          <Sun className="h-4 w-4 mr-2 text-muted-foreground" />
                          <span>Light</span>
                        </div>
                        {theme === "light" && (
                          <span className="text-xs text-muted-foreground font-mono">
                            ✓
                          </span>
                        )}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => setTheme("dark")}
                        className="cursor-pointer flex items-center justify-between"
                      >
                        <div className="flex items-center">
                          <Moon className="h-4 w-4 mr-2 text-muted-foreground" />
                          <span>Dark</span>
                        </div>
                        {theme === "dark" && (
                          <span className="text-xs text-muted-foreground font-mono">
                            ✓
                          </span>
                        )}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => setTheme("system")}
                        className="cursor-pointer flex items-center justify-between"
                      >
                        <div className="flex items-center">
                          <Laptop className="h-4 w-4 mr-2 text-muted-foreground" />
                          <span>System</span>
                        </div>
                        {theme === "system" && (
                          <span className="text-xs text-muted-foreground font-mono">
                            ✓
                          </span>
                        )}
                      </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuPortal>
                </DropdownMenuSub>

                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="cursor-pointer text-red-600 focus:text-red-500 focus:bg-red-500/10 font-semibold"
                  onClick={handleSignOut}
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        )}
      </SidebarMenu>
    </SidebarFooter>
  );
};
