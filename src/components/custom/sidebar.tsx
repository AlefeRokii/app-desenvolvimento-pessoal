"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, DollarSign, Table, BookOpen, BarChart3, X, BookMarked } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

const navItems = [
  {
    title: "Dashboard",
    href: "/",
    icon: Home,
    description: "Visão geral"
  },
  {
    title: "Financeiro",
    href: "/financeiro",
    icon: DollarSign,
    description: "Gestão mensal"
  },
  {
    title: "Planilhas",
    href: "/planilhas",
    icon: Table,
    description: "Suas planilhas"
  },
  {
    title: "Diário",
    href: "/diario",
    icon: BookOpen,
    description: "Reflexões diárias"
  },
  {
    title: "Livros",
    href: "/livros",
    icon: BookMarked,
    description: "Biblioteca PDF"
  },
  {
    title: "Gráficos",
    href: "/graficos",
    icon: BarChart3,
    description: "Visualizações"
  }
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Overlay para mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={cn(
        "fixed lg:static inset-y-0 left-0 z-50 flex h-screen w-64 flex-col border-r bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 dark:border-slate-800 transition-transform duration-300 ease-in-out",
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        {/* Header */}
        <div className="flex h-16 items-center justify-between border-b dark:border-slate-800 px-6">
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            DevPessoal
          </h1>
          <div className="flex items-center gap-2">
            <div className="hidden lg:block">
              <ThemeToggle />
            </div>
            <button
              onClick={onClose}
              className="lg:hidden p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              <X className="h-5 w-5 text-slate-600 dark:text-slate-400" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/30"
                    : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                )}
              >
                <Icon className="h-5 w-5" />
                <div className="flex flex-col">
                  <span>{item.title}</span>
                  <span className={cn(
                    "text-xs",
                    isActive ? "text-white/80" : "text-slate-500 dark:text-slate-400"
                  )}>
                    {item.description}
                  </span>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="border-t dark:border-slate-800 p-4">
          <div className="rounded-lg bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-950/30 dark:to-blue-950/30 p-3">
            <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Seu progresso hoje
            </p>
            <div className="mt-2 h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700">
              <div className="h-2 w-3/4 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              75% das metas concluídas
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
