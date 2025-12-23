"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Trash2, Calendar, X, TrendingUp, Target, Award } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";

interface DayCheckbox {
  day: number;
  checked: boolean;
}

interface Spreadsheet {
  id: string;
  name: string;
  description: string;
  totalDays: number;
  days: DayCheckbox[];
  createdAt: string;
  color: string;
}

export default function PlanilhasPage() {
  const [spreadsheets, setSpreadsheets] = useState<Spreadsheet[]>([
    {
      id: "1",
      name: "Exercícios Diários",
      description: "Acompanhamento de exercícios físicos",
      totalDays: 30,
      days: Array.from({ length: 30 }, (_, i) => ({ day: i + 1, checked: i < 8 })),
      createdAt: "2024-01-01",
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: "2",
      name: "Leitura",
      description: "Meta de leitura diária",
      totalDays: 30,
      days: Array.from({ length: 30 }, (_, i) => ({ day: i + 1, checked: i < 15 })),
      createdAt: "2024-01-01",
      color: "from-purple-500 to-pink-500"
    },
    {
      id: "3",
      name: "Meditação",
      description: "Prática diária de meditação",
      totalDays: 30,
      days: Array.from({ length: 30 }, (_, i) => ({ day: i + 1, checked: i < 12 })),
      createdAt: "2024-01-01",
      color: "from-green-500 to-emerald-500"
    }
  ]);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedSpreadsheet, setSelectedSpreadsheet] = useState<string | null>(null);
  const [newSpreadsheet, setNewSpreadsheet] = useState({
    name: "",
    description: "",
    totalDays: 30,
    color: "from-blue-500 to-cyan-500"
  });

  const colorOptions = [
    { name: "Azul", value: "from-blue-500 to-cyan-500" },
    { name: "Roxo", value: "from-purple-500 to-pink-500" },
    { name: "Verde", value: "from-green-500 to-emerald-500" },
    { name: "Laranja", value: "from-orange-500 to-red-500" },
    { name: "Amarelo", value: "from-yellow-500 to-orange-500" }
  ];

  const handleCreateSpreadsheet = () => {
    if (!newSpreadsheet.name.trim()) return;
    if (newSpreadsheet.totalDays < 1 || newSpreadsheet.totalDays > 365) return;

    const spreadsheet: Spreadsheet = {
      id: Date.now().toString(),
      name: newSpreadsheet.name,
      description: newSpreadsheet.description,
      totalDays: newSpreadsheet.totalDays,
      days: Array.from({ length: newSpreadsheet.totalDays }, (_, i) => ({ 
        day: i + 1, 
        checked: false 
      })),
      createdAt: new Date().toISOString(),
      color: newSpreadsheet.color
    };

    setSpreadsheets([...spreadsheets, spreadsheet]);
    setNewSpreadsheet({ name: "", description: "", totalDays: 30, color: "from-blue-500 to-cyan-500" });
    setShowCreateForm(false);
  };

  const handleToggleDay = (spreadsheetId: string, dayIndex: number) => {
    setSpreadsheets(spreadsheets.map(sheet => {
      if (sheet.id === spreadsheetId) {
        const updatedDays = [...sheet.days];
        updatedDays[dayIndex] = { ...updatedDays[dayIndex], checked: !updatedDays[dayIndex].checked };
        return { ...sheet, days: updatedDays };
      }
      return sheet;
    }));
  };

  const handleDeleteSpreadsheet = (id: string) => {
    setSpreadsheets(spreadsheets.filter(sheet => sheet.id !== id));
    if (selectedSpreadsheet === id) {
      setSelectedSpreadsheet(null);
    }
  };

  const selectedSheet = spreadsheets.find(s => s.id === selectedSpreadsheet);

  const getProgress = (sheet: Spreadsheet) => {
    const checkedCount = sheet.days.filter(d => d.checked).length;
    return Math.round((checkedCount / sheet.totalDays) * 100);
  };

  const getStreak = (sheet: Spreadsheet) => {
    let streak = 0;
    for (let i = sheet.days.length - 1; i >= 0; i--) {
      if (sheet.days[i].checked) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
            Minhas Planilhas
          </h1>
          <p className="text-slate-300 mt-1 sm:mt-2 text-sm sm:text-base">
            Acompanhe seus hábitos e metas diárias
          </p>
        </div>
        <Button
          onClick={() => setShowCreateForm(true)}
          className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white shadow-lg w-full sm:w-auto border-0"
        >
          <Plus className="h-4 w-4 mr-2" />
          Nova Planilha
        </Button>
      </div>

      {/* Create Form Modal */}
      {showCreateForm && (
        <Card className="p-4 sm:p-6 border-0 bg-slate-800/90 backdrop-blur-sm shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg sm:text-xl font-bold text-white">
              Criar Nova Planilha
            </h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowCreateForm(false)}
              className="h-8 w-8 p-0 text-slate-400 hover:text-white hover:bg-slate-700"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <div className="space-y-4">
            <div>
              <Label htmlFor="name" className="text-slate-300">
                Nome da Planilha
              </Label>
              <Input
                id="name"
                value={newSpreadsheet.name}
                onChange={(e) => setNewSpreadsheet({ ...newSpreadsheet, name: e.target.value })}
                placeholder="Ex: Exercícios Diários"
                className="mt-1 bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500"
              />
            </div>
            <div>
              <Label htmlFor="description" className="text-slate-300">
                Descrição
              </Label>
              <Input
                id="description"
                value={newSpreadsheet.description}
                onChange={(e) => setNewSpreadsheet({ ...newSpreadsheet, description: e.target.value })}
                placeholder="Breve descrição da planilha"
                className="mt-1 bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500"
              />
            </div>
            <div>
              <Label htmlFor="totalDays" className="text-slate-300">
                Quantidade de Dias (1-365)
              </Label>
              <Input
                id="totalDays"
                type="number"
                min="1"
                max="365"
                value={newSpreadsheet.totalDays}
                onChange={(e) => setNewSpreadsheet({ ...newSpreadsheet, totalDays: parseInt(e.target.value) || 30 })}
                placeholder="30"
                className="mt-1 bg-slate-900/50 border-slate-600 text-white"
              />
            </div>
            <div>
              <Label className="text-slate-300 mb-2 block">Cor do Tema</Label>
              <div className="grid grid-cols-5 gap-2">
                {colorOptions.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => setNewSpreadsheet({ ...newSpreadsheet, color: color.value })}
                    className={`h-10 rounded-lg bg-gradient-to-r ${color.value} transition-all duration-200 ${
                      newSpreadsheet.color === color.value ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-800 scale-110' : 'hover:scale-105'
                    }`}
                    title={color.name}
                  />
                ))}
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <Button
                onClick={handleCreateSpreadsheet}
                className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0"
              >
                Criar Planilha
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowCreateForm(false)}
                className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
              >
                Cancelar
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Overview Stats */}
      {!selectedSpreadsheet && spreadsheets.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="p-4 sm:p-6 border-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500">
                <Target className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-300">Total de Planilhas</p>
                <p className="text-2xl font-bold text-white">{spreadsheets.length}</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4 sm:p-6 border-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-300">Progresso Médio</p>
                <p className="text-2xl font-bold text-white">
                  {Math.round(spreadsheets.reduce((acc, s) => acc + getProgress(s), 0) / spreadsheets.length)}%
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-4 sm:p-6 border-0 bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500">
                <Award className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-300">Maior Sequência</p>
                <p className="text-2xl font-bold text-white">
                  {Math.max(...spreadsheets.map(s => getStreak(s)))} dias
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Spreadsheets Grid */}
      {!selectedSpreadsheet && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {spreadsheets.map((sheet) => {
            const progress = getProgress(sheet);
            const checkedCount = sheet.days.filter(d => d.checked).length;
            const streak = getStreak(sheet);
            
            return (
              <Card
                key={sheet.id}
                className="p-4 sm:p-6 hover:shadow-2xl transition-all duration-300 cursor-pointer border-0 bg-slate-800/90 backdrop-blur-sm hover:scale-105"
                onClick={() => setSelectedSpreadsheet(sheet.id)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${sheet.color} shadow-lg`}>
                    <Calendar className="h-6 w-6 text-white" />
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteSpreadsheet(sheet.id);
                    }}
                    className="h-8 w-8 p-0 hover:bg-red-500/20 text-slate-400 hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <h3 className="text-lg font-bold text-white mb-1">
                  {sheet.name}
                </h3>
                <p className="text-sm text-slate-400 mb-3">
                  {sheet.description}
                </p>
                
                {/* Progress Circle */}
                <div className="flex items-center justify-between mb-4">
                  <div className="relative w-20 h-20">
                    <svg className="w-20 h-20 transform -rotate-90">
                      <circle
                        cx="40"
                        cy="40"
                        r="32"
                        stroke="currentColor"
                        strokeWidth="6"
                        fill="none"
                        className="text-slate-700"
                      />
                      <circle
                        cx="40"
                        cy="40"
                        r="32"
                        stroke="url(#gradient)"
                        strokeWidth="6"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 32}`}
                        strokeDashoffset={`${2 * Math.PI * 32 * (1 - progress / 100)}`}
                        className="transition-all duration-500"
                        strokeLinecap="round"
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" className="text-blue-500" stopColor="currentColor" />
                          <stop offset="100%" className="text-cyan-500" stopColor="currentColor" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xl font-bold text-white">{progress}%</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-2">
                      <Award className="h-4 w-4 text-yellow-400" />
                      <span className="text-sm text-slate-300">Sequência</span>
                    </div>
                    <p className="text-2xl font-bold text-white">{streak} dias</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-700">
                  <span>{checkedCount} de {sheet.totalDays} dias</span>
                  <span className="text-cyan-400 font-medium">Ver detalhes →</span>
                </div>
              </Card>
            );
          })}

          {spreadsheets.length === 0 && !showCreateForm && (
            <Card className="col-span-full p-12 text-center border-2 border-dashed border-slate-700 bg-slate-800/50 backdrop-blur-sm">
              <Calendar className="h-12 w-12 mx-auto text-slate-500 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">
                Nenhuma planilha criada
              </h3>
              <p className="text-slate-400 mb-4">
                Comece criando sua primeira planilha de acompanhamento
              </p>
              <Button
                onClick={() => setShowCreateForm(true)}
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0"
              >
                <Plus className="h-4 w-4 mr-2" />
                Criar Primeira Planilha
              </Button>
            </Card>
          )}
        </div>
      )}

      {/* Spreadsheet Detail View */}
      {selectedSheet && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Button
              variant="outline"
              onClick={() => setSelectedSpreadsheet(null)}
              className="flex-shrink-0 border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              ← Voltar
            </Button>
            <div className="flex-1 min-w-0">
              <h2 className="text-xl sm:text-2xl font-bold text-white truncate">
                {selectedSheet.name}
              </h2>
              <p className="text-sm text-slate-400 truncate">
                {selectedSheet.description}
              </p>
            </div>
          </div>

          {/* Progress Summary */}
          <Card className={`p-4 sm:p-6 border-0 bg-gradient-to-br ${selectedSheet.color} text-white shadow-2xl`}>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold">Progresso Total</h3>
              <span className="text-3xl font-bold">{getProgress(selectedSheet)}%</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden mb-3">
              <div 
                className="h-full bg-white transition-all duration-300 rounded-full"
                style={{ width: `${getProgress(selectedSheet)}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-white/90">
                {selectedSheet.days.filter(d => d.checked).length} de {selectedSheet.totalDays} dias completos
              </span>
              <span className="flex items-center gap-1 text-white/90">
                <Award className="h-4 w-4" />
                {getStreak(selectedSheet)} dias seguidos
              </span>
            </div>
          </Card>

          {/* Checkboxes Grid */}
          <Card className="p-4 sm:p-6 border-0 bg-slate-800/90 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-white mb-4">
              Marque os dias completos
            </h3>
            
            <div className="grid grid-cols-5 sm:grid-cols-7 md:grid-cols-10 lg:grid-cols-15 gap-2 sm:gap-3">
              {selectedSheet.days.map((dayData, index) => (
                <div
                  key={index}
                  className={`flex flex-col items-center gap-2 p-2 sm:p-3 rounded-lg border-2 transition-all duration-200 hover:shadow-lg cursor-pointer ${
                    dayData.checked 
                      ? 'border-cyan-400 bg-cyan-500/20 shadow-cyan-500/50' 
                      : 'border-slate-600 bg-slate-700/50 hover:border-slate-500'
                  }`}
                  onClick={() => handleToggleDay(selectedSheet.id, index)}
                >
                  <span className={`text-xs sm:text-sm font-semibold ${
                    dayData.checked ? 'text-cyan-300' : 'text-slate-400'
                  }`}>
                    Dia {dayData.day}
                  </span>
                  <Checkbox
                    checked={dayData.checked}
                    onCheckedChange={() => handleToggleDay(selectedSheet.id, index)}
                    className={`h-5 w-5 sm:h-6 sm:w-6 ${
                      dayData.checked 
                        ? 'data-[state=checked]:bg-cyan-500 data-[state=checked]:border-cyan-500' 
                        : 'border-slate-500'
                    }`}
                  />
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
