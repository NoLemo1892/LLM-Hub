import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Activity, Shield, Database, Terminal, Layers, LayoutGrid, Settings, Command } from "lucide-react";

export function Sidebar() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", icon: LayoutGrid, label: "Dashboard" },
    { href: "/playground", icon: Terminal, label: "Playground" },
    { href: "/pipelines", icon: Layers, label: "Pipelines" },
    { href: "/knowledge", icon: Database, label: "Knowledge" },
    { href: "/compliance", icon: Shield, label: "Compliance" },
    { href: "/settings", icon: Settings, label: "Settings" },
  ];

  return (
    <aside className="w-64 border-r bg-sidebar flex flex-col h-full fixed left-0 top-0 z-10 hidden md:flex">
      <div className="h-16 border-b flex items-center px-6">
        <div className="flex items-center gap-2 text-primary font-mono font-bold text-lg">
          <Command className="h-5 w-5" />
          <span>NEXUS_AI</span>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <a className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 font-mono",
                isActive 
                  ? "bg-sidebar-primary/10 text-primary border border-primary/20 shadow-[0_0_10px_rgba(6,182,212,0.1)]" 
                  : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
              )}>
                <item.icon className={cn("h-4 w-4", isActive ? "text-primary" : "text-muted-foreground")} />
                {item.label}
              </a>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="bg-card/50 p-3 rounded border border-border">
          <div className="flex justify-between items-center text-xs text-muted-foreground mb-2 font-mono">
            <span>SYSTEM STATUS</span>
            <span className="text-green-500">ONLINE</span>
          </div>
          <div className="h-1 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-green-500 w-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </aside>
  );
}
