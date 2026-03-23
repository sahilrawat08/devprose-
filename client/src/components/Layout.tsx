import { Link, Outlet, useLocation } from "react-router-dom";
import { useTheme } from "./theme-provider";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Wrench, Type, Hash, ShieldCheck, Clock, FileCode, Network } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
    >
      <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}

const TOOLS = [
  { name: "UUID & Hash", path: "/hash", icon: Hash },
  { name: "Regex Tester", path: "/regex", icon: Type },
  { name: "Format & Diff", path: "/format", icon: FileCode },
  { name: "JWT Decoder", path: "/jwt", icon: ShieldCheck },
  { name: "Cron Builder", path: "/cron", icon: Clock },
  { name: "API Tester", path: "/api", icon: Network },
];

export function Layout() {
  const location = useLocation();

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <aside className="w-64 border-r bg-muted/20 flex flex-col">
        <div className="h-14 border-b flex items-center px-4 gap-2">
          <Wrench className="w-5 h-5 text-primary" />
          <h1 className="font-semibold text-lg tracking-tight">DevProse Suite</h1>
        </div>
        <ScrollArea className="flex-1 py-4">
          <nav className="grid gap-1 px-2">
            {TOOLS.map((tool) => {
              const Icon = tool.icon;
              const isActive = location.pathname.startsWith(tool.path);
              return (
                <Link key={tool.path} to={tool.path}>
                  <Button
                    variant={isActive ? "secondary" : "ghost"}
                    className="w-full justify-start gap-3 px-3 relative"
                  >
                    <Icon className="w-4 h-4" />
                    {tool.name}
                    {isActive && (
                      <span className="absolute inset-y-0 left-0 w-1 rounded-r-full bg-primary" />
                    )}
                  </Button>
                </Link>
              );
            })}
          </nav>
        </ScrollArea>
      </aside>
      <main className="flex-1 flex flex-col relative min-w-0">
        <header className="h-14 border-b flex items-center justify-between px-6 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-10 relative">
          <h2 className="text-sm font-medium text-muted-foreground">
            {TOOLS.find(t => location.pathname.startsWith(t.path))?.name || "Dashboard"}
          </h2>
          <div className="flex items-center gap-4">
            <ThemeToggle />
          </div>
        </header>
        <div className="flex-1 overflow-auto p-6 bg-muted/5">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
