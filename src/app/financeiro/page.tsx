"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, TrendingUp, TrendingDown, DollarSign, Trash2 } from "lucide-react";
import { Transaction } from "@/lib/types";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

// Cores para despesas (excluindo verde e azul)
const EXPENSE_COLORS = ['#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316', '#fb923c', '#a855f7'];

export default function FinanceiroPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: "1",
      type: "entrada",
      category: "Salário",
      amount: 5000,
      description: "Salário mensal",
      date: new Date("2024-01-15")
    },
    {
      id: "2",
      type: "saida",
      category: "Alimentação",
      amount: 450,
      description: "Mercado",
      date: new Date("2024-01-16")
    },
    {
      id: "3",
      type: "saida",
      category: "Transporte",
      amount: 200,
      description: "Combustível",
      date: new Date("2024-01-17")
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    type: "entrada" as "entrada" | "saida",
    category: "",
    amount: "",
    description: ""
  });

  const totalIncome = transactions
    .filter(t => t.type === "entrada")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === "saida")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  // Preparar dados para o gráfico de pizza
  const pieChartData = [];
  
  // Adicionar receitas por categoria (Salário = verde, Ganhos extras = azul)
  const incomeByCategory = transactions
    .filter(t => t.type === "entrada")
    .reduce((acc, t) => {
      const existing = acc.find(item => item.name === t.category);
      if (existing) {
        existing.value += t.amount;
      } else {
        acc.push({ 
          name: t.category, 
          value: t.amount,
          type: 'entrada',
          // Salário = verde, outros ganhos = azul
          color: t.category.toLowerCase().includes('salário') || t.category.toLowerCase().includes('salario') 
            ? '#10b981' 
            : '#3b82f6'
        });
      }
      return acc;
    }, [] as { name: string; value: number; type: string; color: string }[]);

  // Adicionar despesas por categoria (cores variadas, exceto verde e azul)
  const expensesByCategory = transactions
    .filter(t => t.type === "saida")
    .reduce((acc, t) => {
      const existing = acc.find(item => item.name === t.category);
      if (existing) {
        existing.value += t.amount;
      } else {
        acc.push({ 
          name: t.category, 
          value: t.amount,
          type: 'saida',
          color: '' // Será atribuída depois
        });
      }
      return acc;
    }, [] as { name: string; value: number; type: string; color: string }[]);

  // Atribuir cores às despesas
  expensesByCategory.forEach((expense, index) => {
    expense.color = EXPENSE_COLORS[index % EXPENSE_COLORS.length];
  });

  pieChartData.push(...incomeByCategory, ...expensesByCategory);

  const handleAddTransaction = () => {
    if (!formData.category || !formData.amount) return;

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: formData.type,
      category: formData.category,
      amount: parseFloat(formData.amount),
      description: formData.description,
      date: new Date()
    };

    setTransactions([newTransaction, ...transactions]);
    setFormData({ type: "entrada", category: "", amount: "", description: "" });
    setShowForm(false);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 lg:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            Gestão Financeira
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1 sm:mt-2 text-sm sm:text-base">
            Controle suas finanças mensais
          </p>
        </div>
        <Button
          onClick={() => setShowForm(!showForm)}
          className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 w-full sm:w-auto"
        >
          <Plus className="h-4 w-4 mr-2" />
          Nova Transação
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
        <Card className="p-4 sm:p-6 border-0 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30">
          <div className="flex items-center gap-3">
            <div className="p-2 sm:p-3 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg flex-shrink-0">
              <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">
                Receitas
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-green-700 dark:text-green-400 truncate">
                R$ {totalIncome.toFixed(2)}
              </h3>
            </div>
          </div>
        </Card>

        <Card className="p-4 sm:p-6 border-0 bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30">
          <div className="flex items-center gap-3">
            <div className="p-2 sm:p-3 rounded-xl bg-gradient-to-br from-red-500 to-orange-600 shadow-lg flex-shrink-0">
              <TrendingDown className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">
                Despesas
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-red-700 dark:text-red-400 truncate">
                R$ {totalExpenses.toFixed(2)}
              </h3>
            </div>
          </div>
        </Card>

        <Card className="p-4 sm:p-6 border-0 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30">
          <div className="flex items-center gap-3">
            <div className="p-2 sm:p-3 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 shadow-lg flex-shrink-0">
              <DollarSign className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">
                Saldo
              </p>
              <h3 className={`text-xl sm:text-2xl font-bold truncate ${balance >= 0 ? 'text-blue-700 dark:text-blue-400' : 'text-red-700 dark:text-red-400'}`}>
                R$ {balance.toFixed(2)}
              </h3>
            </div>
          </div>
        </Card>
      </div>

      {/* Add Transaction Form */}
      {showForm && (
        <Card className="p-4 sm:p-6 border-0 bg-white dark:bg-slate-800">
          <h3 className="text-base sm:text-lg font-bold mb-4 text-slate-900 dark:text-white">
            Nova Transação
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm text-slate-700 dark:text-slate-300">Tipo</Label>
              <Select value={formData.type} onValueChange={(value: "entrada" | "saida") => setFormData({...formData, type: value})}>
                <SelectTrigger className="dark:bg-slate-900 dark:border-slate-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="entrada">Receita</SelectItem>
                  <SelectItem value="saida">Despesa</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm text-slate-700 dark:text-slate-300">Categoria</Label>
              <Input
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                placeholder="Ex: Salário, Alimentação..."
                className="text-sm dark:bg-slate-900 dark:border-slate-700"
              />
            </div>

            <div>
              <Label className="text-sm text-slate-700 dark:text-slate-300">Valor (R$)</Label>
              <Input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: e.target.value})}
                placeholder="0.00"
                className="text-sm dark:bg-slate-900 dark:border-slate-700"
              />
            </div>

            <div>
              <Label className="text-sm text-slate-700 dark:text-slate-300">Descrição</Label>
              <Input
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Descrição opcional"
                className="text-sm dark:bg-slate-900 dark:border-slate-700"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 mt-4">
            <Button onClick={handleAddTransaction} className="bg-gradient-to-r from-green-500 to-emerald-600 w-full sm:w-auto">
              Adicionar
            </Button>
            <Button variant="outline" onClick={() => setShowForm(false)} className="w-full sm:w-auto dark:border-slate-700 dark:hover:bg-slate-800">
              Cancelar
            </Button>
          </div>
        </Card>
      )}

      {/* Gráfico de Pizza - Distribuição Financeira */}
      {pieChartData.length > 0 && (
        <Card className="p-4 sm:p-6 border-0 bg-white dark:bg-slate-800">
          <h3 className="text-base sm:text-lg font-bold mb-4 text-slate-900 dark:text-white">
            Distribuição Financeira
          </h3>
          <div className="w-full h-[300px] sm:h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieChartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.color} 
                    />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => `R$ ${value.toFixed(2)}`}
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    padding: '8px 12px'
                  }}
                />
                <Legend 
                  verticalAlign="bottom" 
                  height={36}
                  formatter={(value) => <span className="text-sm text-slate-700 dark:text-slate-300">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}

      {/* Transactions List */}
      <Card className="p-4 sm:p-6 border-0 bg-white dark:bg-slate-800">
        <h3 className="text-base sm:text-lg font-bold mb-4 text-slate-900 dark:text-white">
          Transações Recentes
        </h3>
        <div className="space-y-3">
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between p-3 sm:p-4 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors gap-3"
            >
              <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                <div className={`p-2 rounded-lg flex-shrink-0 ${
                  transaction.type === "entrada"
                    ? "bg-green-100 dark:bg-green-900/30"
                    : "bg-red-100 dark:bg-red-900/30"
                }`}>
                  {transaction.type === "entrada" ? (
                    <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 dark:text-green-400" />
                  ) : (
                    <TrendingDown className="h-4 w-4 sm:h-5 sm:w-5 text-red-600 dark:text-red-400" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-slate-900 dark:text-white text-sm sm:text-base truncate">
                    {transaction.category}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 truncate">
                    {transaction.description} • {transaction.date.toLocaleDateString('pt-BR')}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                <p className={`text-sm sm:text-lg font-bold ${
                  transaction.type === "entrada"
                    ? "text-green-600 dark:text-green-400"
                    : "text-red-600 dark:text-red-400"
                }`}>
                  {transaction.type === "entrada" ? "+" : "-"}R$ {transaction.amount.toFixed(2)}
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDeleteTransaction(transaction.id)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/30 p-2"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
