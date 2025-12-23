"use client";

import { Card } from "@/components/ui/card";
import { DollarSign, Table, BookOpen, TrendingUp, Target, Calendar } from "lucide-react";

export default function Home() {
  const stats = [
    {
      title: "Saldo do Mês",
      value: "R$ 2.450,00",
      change: "+12%",
      icon: DollarSign,
      color: "from-green-500 to-emerald-600"
    },
    {
      title: "Planilhas Ativas",
      value: "8",
      change: "+2 esta semana",
      icon: Table,
      color: "from-blue-500 to-cyan-600"
    },
    {
      title: "Entradas no Diário",
      value: "23",
      change: "Este mês",
      icon: BookOpen,
      color: "from-purple-500 to-pink-600"
    },
    {
      title: "Metas Concluídas",
      value: "75%",
      change: "15/20 metas",
      icon: Target,
      color: "from-orange-500 to-red-600"
    }
  ];

  const recentActivities = [
    { type: "Financeiro", action: "Adicionou despesa: Mercado", time: "Há 2 horas" },
    { type: "Diário", action: "Nova entrada: Reflexões do dia", time: "Há 5 horas" },
    { type: "Planilha", action: "Atualizou: Controle de Estudos", time: "Ontem" },
    { type: "Meta", action: "Concluiu: Ler 30 minutos", time: "Ontem" }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 lg:space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          Bem-vindo de volta!
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1 sm:mt-2 text-sm sm:text-base">
          Aqui está um resumo do seu progresso
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border-0 bg-white dark:bg-slate-800">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">
                    {stat.title}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-bold mt-1 sm:mt-2 text-slate-900 dark:text-white">
                    {stat.value}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {stat.change}
                  </p>
                </div>
                <div className={`p-2 sm:p-3 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg`}>
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        {/* Recent Activities */}
        <Card className="p-4 sm:p-6 border-0 bg-white dark:bg-slate-800">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600" />
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Atividades Recentes
            </h2>
          </div>
          <div className="space-y-3 sm:space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 p-2 sm:p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                <div className="h-2 w-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 mt-2" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-medium text-slate-900 dark:text-white truncate">
                    {activity.action}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {activity.type} • {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="p-4 sm:p-6 border-0 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/30 dark:to-blue-950/30">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600" />
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Ações Rápidas
            </h2>
          </div>
          <div className="space-y-3">
            <button className="w-full p-3 sm:p-4 rounded-xl bg-white dark:bg-slate-800 hover:shadow-lg transition-all duration-300 text-left border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex-shrink-0">
                  <DollarSign className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="font-medium text-slate-900 dark:text-white text-sm sm:text-base">Adicionar Transação</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Registre receitas ou despesas</p>
                </div>
              </div>
            </button>

            <button className="w-full p-3 sm:p-4 rounded-xl bg-white dark:bg-slate-800 hover:shadow-lg transition-all duration-300 text-left border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 flex-shrink-0">
                  <BookOpen className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="font-medium text-slate-900 dark:text-white text-sm sm:text-base">Escrever no Diário</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Registre seus pensamentos</p>
                </div>
              </div>
            </button>

            <button className="w-full p-3 sm:p-4 rounded-xl bg-white dark:bg-slate-800 hover:shadow-lg transition-all duration-300 text-left border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 flex-shrink-0">
                  <Table className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="font-medium text-slate-900 dark:text-white text-sm sm:text-base">Nova Planilha</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Crie uma planilha customizada</p>
                </div>
              </div>
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
