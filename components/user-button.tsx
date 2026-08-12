"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  LogOut,
  Settings,
  BookOpenCheck,
  Sun,
  Moon,
  Laptop,
} from "lucide-react";
import { toast } from "sonner";
import { useTheme } from "next-themes";

import { authClient } from "@/lib/auth-client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuPortal,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu";

export function UserButton() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const { setTheme, theme } = useTheme();

  if (isPending) {
    return <div className="h-8 w-8 rounded-full bg-muted animate-pulse" />;
  }

  if (!session) {
    return null;
  }

  const { user } = session;

  const handleSignOut = async () => {
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            toast.success("Signed out successfully");
            router.push("/sign-in");
          },
          onError: (ctx) => {
            toast.error(ctx.error.message || "Failed to sign out");
          },
        },
      });
    } catch (err) {
      toast.error("An error occurred during sign out");
    }
  };

  const initials = user.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : user.email.slice(0, 2).toUpperCase();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="relative h-8 w-8 rounded-full border border-border/50 hover:bg-accent p-0 overflow-hidden focus-visible:ring-0 focus-visible:ring-offset-0"
        >
          <Avatar className="h-8 w-8">
            <AvatarImage
              src={user.image ?? undefined}
              alt={user.name ?? "User"}
            />
            <AvatarFallback className="bg-primary/10 text-primary font-semibold text-xs">
              {initials}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 font-sans" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-semibold text-foreground leading-none">
              {user.name || "User"}
            </p>
            <p className="text-xs text-muted-foreground leading-none truncate mt-0.5">
              {user.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild className="cursor-pointer">
          <Link href="/dashboard">
            <LayoutDashboard className="h-4 w-4 mr-2 text-muted-foreground" />
            <span>Dashboard</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild className="cursor-pointer">
          <Link href="/settings">
            <Settings className="h-4 w-4 mr-2 text-muted-foreground" />
            <span>Settings</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />

        {/* Theme Toggling Sub-menu */}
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
  );
}
