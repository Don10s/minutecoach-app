
"use client";

import type { PropsWithChildren } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  BotMessageSquare,
  CreditCard,
  Settings,
  Menu,
  Briefcase,
  LogOut,
  User as UserIcon,
  Shield,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useUser, logout } from "@/lib/firebase/auth";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "@/hooks/use-toast";

const navigation = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "Practice", href: "/practice", icon: BotMessageSquare },
  { name: "Billing", href: "/billing", icon: CreditCard },
  { name: "Settings", href: "/settings", icon: Settings },
];

const ADMIN_EMAIL = "Clifford0553@gmail.com"; // TODO: Change this to your admin email

export function AppShell({ children }: PropsWithChildren) {
  const pathname = usePathname();
  const { user } = useUser();
  const router = useRouter();

  const handleLogout = async () => {
      try {
          await logout();
          toast({ description: "You have been logged out." });
          router.push('/login');
      } catch (error: any) {
          toast({ variant: 'destructive', title: 'Logout failed', description: error.message });
      }
  }

  const sidebarNav = (
    <nav className="flex flex-col gap-2 p-4">
      <Link href="/" className="mb-4 flex items-center gap-2 text-lg font-semibold">
        <Briefcase className="h-6 w-6 text-primary" />
        <span>MinuteCoach</span>
      </Link>
      {navigation.map((item) => (
        <Link
          key={item.name}
          href={item.href}
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
            pathname === item.href && "bg-accent/10 text-primary font-medium"
          )}
        >
          <item.icon className="h-4 w-4" />
          {item.name}
        </Link>
      ))}
    </nav>
  );

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-card md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          {sidebarNav}
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center justify-between gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
          <div className="flex items-center gap-4 md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="shrink-0"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[280px] p-0 bg-card">
                {sidebarNav}
              </SheetContent>
            </Sheet>
            <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
              <Briefcase className="h-6 w-6 text-primary" />
              <span className="sr-only">MinuteCoach</span>
            </Link>
          </div>
          <div className="flex-1" />
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" size="icon" className="rounded-full">
                  <Avatar>
                      <AvatarImage src={`https://placehold.co/40x40.png`} data-ai-hint="person avatar" />
                      <AvatarFallback>{user.email?.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <span className="sr-only">Toggle user menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => router.push('/settings')}>
                    <Settings className="mr-2" />
                    Settings
                </DropdownMenuItem>
                {user.email === ADMIN_EMAIL && (
                    <DropdownMenuItem onClick={() => router.push('/admin')}>
                        <Shield className="mr-2" />
                        Admin
                    </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2" />
                    Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
              <Button asChild>
                  <Link href="/login">Login</Link>
              </Button>
          )}
        </header>
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 bg-background/50">
          {children}
        </main>
      </div>
    </div>
  );
}
