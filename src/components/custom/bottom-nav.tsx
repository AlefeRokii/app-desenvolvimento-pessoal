"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, DollarSign, BookOpen, BookMarked, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  {
    title: "Início",
    href: "/",
    icon: Home,
  },
  {
    title: "Financeiro",
    href: "/financeiro",
    icon: DollarSign,
  },
  {
    title: "Diário",
    href: "/diario",
    icon: BookOpen,
  },
  {
    title: "Livros",
    href: "/livros",
    icon: BookMarked,
  },
  {
    title: "Gráficos",
    href: "/graficos",
    icon: BarChart3,
  },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden border-t bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg dark:border-slate-800 shadow-lg">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all duration-200 min-w-[60px]",
                isActive
                  ? "text-purple-600 dark:text-purple-400"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              )}
            >
              <div className={cn(
                "relative",
                isActive && "scale-110"
              )}>
                <Icon className="h-6 w-6" />
                {isActive && (
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-purple-600 dark:bg-purple-400" />
                )}
              </div>
              <span className={cn(
                "text-xs font-medium",
                isActive && "font-semibold"
              )}>
                {item.title}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
