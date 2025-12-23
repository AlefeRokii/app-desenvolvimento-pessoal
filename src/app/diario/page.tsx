"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Plus, 
  BookOpen, 
  Smile, 
  Meh, 
  Frown, 
  Heart, 
  Zap, 
  Trash2,
  Search,
  Tag,
  Link2,
  Calendar,
  FileText,
  Grid,
  List,
  Edit,
  Eye,
  Hash,
  Clock,
  Star,
  Archive,
  Mic,
  Square,
  Play,
  Pause,
  Download,
  Volume2
} from "lucide-react";
import { DiaryEntry } from "@/lib/types";

export default function DiarioPage() {
  const [entries, setEntries] = useState<DiaryEntry[]>([
    {
      id: "1",
      title: "Primeiro dia de trabalho",
      content: `# Primeiro Dia no Novo Emprego

Hoje foi meu primeiro dia no novo emprego. Estou **muito animado** com as possibilidades!

## Destaques do Dia
- Conheci a equipe
- Configurei meu ambiente de trabalho
- Primeira reunião de alinhamento

> "O começo de algo novo sempre traz energia renovada"

#trabalho #novocomeço #motivação`,
      date: new Date("2024-01-15"),
      mood: "motivado",
      tags: ["trabalho", "novocomeço", "motivação"],
      isFavorite: true
    },
    {
      id: "2",
      title: "Reflexões sobre produtividade",
      content: `# Gestão de Tempo

Percebi que preciso melhorar minha **gestão de tempo**. Vou começar a usar técnicas de pomodoro.

## Técnicas que vou implementar:
1. Pomodoro (25min foco + 5min pausa)
2. Time blocking no calendário
3. Lista de prioridades diárias

Relacionado: [[Primeiro dia de trabalho]]

#produtividade #técnicas #autodesenvolvimento`,
      date: new Date("2024-01-16"),
      mood: "neutro",
      tags: ["produtividade", "técnicas", "autodesenvolvimento"],
      isFavorite: false
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [displayMode, setDisplayMode] = useState<"edit" | "preview">("preview");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    mood: "neutro" as DiaryEntry["mood"],
    tags: [] as string[],
    isFavorite: false,
    audioUrl: undefined as string | undefined
  });

  // Audio recording states
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const moodIcons = {
    feliz: { icon: Smile, color: "text-yellow-500", bg: "bg-yellow-100 dark:bg-yellow-900/30", label: "Feliz" },
    neutro: { icon: Meh, color: "text-blue-500", bg: "bg-blue-100 dark:bg-blue-900/30", label: "Neutro" },
    triste: { icon: Frown, color: "text-gray-500", bg: "bg-gray-100 dark:bg-gray-900/30", label: "Triste" },
    ansioso: { icon: Zap, color: "text-orange-500", bg: "bg-orange-100 dark:bg-orange-900/30", label: "Ansioso" },
    motivado: { icon: Heart, color: "text-pink-500", bg: "bg-pink-100 dark:bg-pink-900/30", label: "Motivado" }
  };

  // Extrair todas as tags únicas
  const allTags = useMemo(() => {
    const tagsSet = new Set<string>();
    entries.forEach(entry => {
      entry.tags?.forEach(tag => tagsSet.add(tag));
    });
    return Array.from(tagsSet).sort();
  }, [entries]);

  // Filtrar entradas
  const filteredEntries = useMemo(() => {
    return entries.filter(entry => {
      const matchesSearch = 
        entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesTag = !selectedTag || entry.tags?.includes(selectedTag);
      
      return matchesSearch && matchesTag;
    });
  }, [entries, searchQuery, selectedTag]);

  // Audio recording functions
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        setAudioBlob(audioBlob);
        const audioUrl = URL.createObjectURL(audioBlob);
        setFormData(prev => ({ ...prev, audioUrl }));
        
        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setIsPaused(false);
      setRecordingTime(0);

      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (error) {
      console.error("Erro ao acessar microfone:", error);
      alert("Não foi possível acessar o microfone. Verifique as permissões.");
    }
  };

  const pauseRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
      mediaRecorderRef.current.pause();
      setIsPaused(true);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };

  const resumeRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "paused") {
      mediaRecorderRef.current.resume();
      setIsPaused(false);
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };

  const deleteAudio = () => {
    if (formData.audioUrl) {
      URL.revokeObjectURL(formData.audioUrl);
    }
    setAudioBlob(null);
    setFormData(prev => ({ ...prev, audioUrl: undefined }));
    setRecordingTime(0);
  };

  const togglePlayAudio = () => {
    if (!audioRef.current || !formData.audioUrl) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const downloadAudio = () => {
    if (!audioBlob) return;
    
    const url = URL.createObjectURL(audioBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `audio-diario-${Date.now()}.webm`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      if (formData.audioUrl) {
        URL.revokeObjectURL(formData.audioUrl);
      }
    };
  }, []);

  // Renderizar markdown simples
  const renderMarkdown = (text: string) => {
    let html = text;
    
    // Headers
    html = html.replace(/^### (.*$)/gim, '<h3 class="text-lg font-bold mt-4 mb-2 text-slate-900 dark:text-white">$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold mt-4 mb-2 text-slate-900 dark:text-white">$1</h2>');
    html = html.replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mt-4 mb-3 text-slate-900 dark:text-white">$1</h1>');
    
    // Bold
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-slate-900 dark:text-white">$1</strong>');
    
    // Italic
    html = html.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');
    
    // Links internos [[nota]]
    html = html.replace(/\[\[(.*?)\]\]/g, '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-sm"><svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>$1</span>');
    
    // Blockquotes
    html = html.replace(/^> (.*$)/gim, '<blockquote class="border-l-4 border-purple-500 pl-4 py-2 my-3 italic text-slate-600 dark:text-slate-400 bg-purple-50 dark:bg-purple-900/20">$1</blockquote>');
    
    // Lists
    html = html.replace(/^- (.*$)/gim, '<li class="ml-4 list-disc text-slate-700 dark:text-slate-300">$1</li>');
    html = html.replace(/^\d+\. (.*$)/gim, '<li class="ml-4 list-decimal text-slate-700 dark:text-slate-300">$1</li>');
    
    // Tags #tag
    html = html.replace(/#(\w+)/g, '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium"><svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"></path></svg>$1</span>');
    
    // Line breaks
    html = html.replace(/\n/g, '<br />');
    
    return html;
  };

  const handleAddEntry = () => {
    if (!formData.title || !formData.content) return;

    // Extrair tags do conteúdo
    const contentTags = formData.content.match(/#(\w+)/g)?.map(tag => tag.slice(1)) || [];
    const allEntryTags = [...new Set([...formData.tags, ...contentTags])];

    if (editingId) {
      setEntries(entries.map(entry => 
        entry.id === editingId 
          ? { ...entry, ...formData, tags: allEntryTags }
          : entry
      ));
      setEditingId(null);
    } else {
      const newEntry: DiaryEntry = {
        id: Date.now().toString(),
        title: formData.title,
        content: formData.content,
        date: new Date(),
        mood: formData.mood,
        tags: allEntryTags,
        isFavorite: formData.isFavorite,
        audioUrl: formData.audioUrl
      };
      setEntries([newEntry, ...entries]);
    }

    setFormData({ title: "", content: "", mood: "neutro", tags: [], isFavorite: false, audioUrl: undefined });
    setAudioBlob(null);
    setRecordingTime(0);
    setShowForm(false);
  };

  const handleEditEntry = (entry: DiaryEntry) => {
    setFormData({
      title: entry.title,
      content: entry.content,
      mood: entry.mood || "neutro",
      tags: entry.tags || [],
      isFavorite: entry.isFavorite || false,
      audioUrl: entry.audioUrl
    });
    setEditingId(entry.id);
    setShowForm(true);
    setDisplayMode("edit");
  };

  const handleDeleteEntry = (id: string) => {
    const entry = entries.find(e => e.id === id);
    if (entry?.audioUrl) {
      URL.revokeObjectURL(entry.audioUrl);
    }
    setEntries(entries.filter(e => e.id !== id));
  };

  const toggleFavorite = (id: string) => {
    setEntries(entries.map(entry => 
      entry.id === id 
        ? { ...entry, isFavorite: !entry.isFavorite }
        : entry
    ));
  };

  const handleAddTag = (tag: string) => {
    if (tag && !formData.tags.includes(tag)) {
      setFormData({ ...formData, tags: [...formData.tags, tag] });
    }
  };

  const handleRemoveTag = (tag: string) => {
    setFormData({ ...formData, tags: formData.tags.filter(t => t !== tag) });
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 lg:space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Diário Digital
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1 sm:mt-2 text-sm sm:text-base">
              Sistema avançado de notas e reflexões com gravação de áudio
            </p>
          </div>
          <Button
            onClick={() => {
              setShowForm(!showForm);
              setEditingId(null);
              setFormData({ title: "", content: "", mood: "neutro", tags: [], isFavorite: false, audioUrl: undefined });
              setAudioBlob(null);
              setRecordingTime(0);
            }}
            className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 w-full sm:w-auto"
          >
            <Plus className="h-4 w-4 mr-2" />
            Nova Nota
          </Button>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar em notas, tags, conteúdo..."
              className="pl-10 dark:bg-slate-900 dark:border-slate-700"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("grid")}
              className={viewMode === "grid" ? "bg-purple-600" : ""}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("list")}
              className={viewMode === "list" ? "bg-purple-600" : ""}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        <Card className="p-3 sm:p-4 border-0 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/30 dark:to-purple-900/30">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600 dark:text-purple-400 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">{entries.length}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 truncate">Total</p>
            </div>
          </div>
        </Card>

        {Object.entries(moodIcons).slice(0, 5).map(([mood, { icon: Icon, color, bg }]) => {
          const count = entries.filter(e => e.mood === mood).length;
          return (
            <Card key={mood} className={`p-3 sm:p-4 border-0 ${bg}`}>
              <div className="flex items-center gap-2">
                <Icon className={`h-4 w-4 sm:h-5 sm:w-5 ${color} flex-shrink-0`} />
                <div className="min-w-0">
                  <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">{count}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 capitalize truncate">{mood}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Tags Filter */}
      {allTags.length > 0 && (
        <Card className="p-4 border-0 bg-white dark:bg-slate-800">
          <div className="flex items-center gap-2 mb-3">
            <Hash className="h-4 w-4 text-slate-600 dark:text-slate-400" />
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Tags</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedTag === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedTag(null)}
              className={selectedTag === null ? "bg-purple-600" : ""}
            >
              Todas
            </Button>
            {allTags.map(tag => (
              <Button
                key={tag}
                variant={selectedTag === tag ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                className={selectedTag === tag ? "bg-purple-600" : ""}
              >
                #{tag}
              </Button>
            ))}
          </div>
        </Card>
      )}

      {/* Add/Edit Entry Form */}
      {showForm && (
        <Card className="p-4 sm:p-6 border-0 bg-white dark:bg-slate-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              {editingId ? "Editar Nota" : "Nova Nota"}
            </h3>
            <div className="flex gap-2">
              <Button
                variant={displayMode === "edit" ? "default" : "outline"}
                size="sm"
                onClick={() => setDisplayMode("edit")}
                className={displayMode === "edit" ? "bg-purple-600" : ""}
              >
                <Edit className="h-4 w-4" />
              </Button>
              <Button
                variant={displayMode === "preview" ? "default" : "outline"}
                size="sm"
                onClick={() => setDisplayMode("preview")}
                className={displayMode === "preview" ? "bg-purple-600" : ""}
              >
                <Eye className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <Label className="text-sm text-slate-700 dark:text-slate-300">Título</Label>
              <Input
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                placeholder="Título da nota..."
                className="text-sm dark:bg-slate-900 dark:border-slate-700"
              />
            </div>

            <div>
              <Label className="text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <Smile className="h-4 w-4" />
                Humor
              </Label>
              <div className="flex gap-2 mt-2 overflow-x-auto pb-2">
                {Object.entries(moodIcons).map(([mood, { icon: Icon, color, label }]) => (
                  <button
                    key={mood}
                    onClick={() => setFormData({...formData, mood: mood as DiaryEntry["mood"]})}
                    className={`p-2 sm:p-3 rounded-lg border-2 transition-all flex-shrink-0 flex flex-col items-center gap-1 ${
                      formData.mood === mood
                        ? "border-purple-500 bg-purple-50 dark:bg-purple-900/30"
                        : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
                    }`}
                    title={label}
                  >
                    <Icon className={`h-5 w-5 sm:h-6 sm:w-6 ${color}`} />
                    <span className="text-xs text-slate-600 dark:text-slate-400">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Audio Recording Section */}
            <div>
              <Label className="text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2 mb-3">
                <Mic className="h-4 w-4" />
                Gravação de Áudio
              </Label>
              
              {!formData.audioUrl ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    {!isRecording ? (
                      <Button
                        onClick={startRecording}
                        className="bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700"
                      >
                        <Mic className="h-4 w-4 mr-2" />
                        Iniciar Gravação
                      </Button>
                    ) : (
                      <>
                        {!isPaused ? (
                          <Button
                            onClick={pauseRecording}
                            variant="outline"
                            className="border-orange-500 text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-900/30"
                          >
                            <Pause className="h-4 w-4 mr-2" />
                            Pausar
                          </Button>
                        ) : (
                          <Button
                            onClick={resumeRecording}
                            className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
                          >
                            <Play className="h-4 w-4 mr-2" />
                            Continuar
                          </Button>
                        )}
                        <Button
                          onClick={stopRecording}
                          variant="outline"
                          className="border-red-500 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30"
                        >
                          <Square className="h-4 w-4 mr-2" />
                          Parar
                        </Button>
                        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-50 dark:bg-red-900/30">
                          <div className={`w-3 h-3 rounded-full ${isPaused ? 'bg-orange-500' : 'bg-red-500 animate-pulse'}`} />
                          <span className="text-sm font-mono font-bold text-slate-900 dark:text-white">
                            {formatTime(recordingTime)}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                  {isRecording && (
                    <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-2">
                      <Volume2 className="h-3 w-3" />
                      {isPaused ? "Gravação pausada" : "Gravando... Fale agora"}
                    </p>
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-4 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 border border-purple-200 dark:border-purple-800">
                    <Button
                      onClick={togglePlayAudio}
                      size="sm"
                      className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700"
                    >
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </Button>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        Áudio gravado
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        Duração: {formatTime(recordingTime)}
                      </p>
                    </div>
                    <Button
                      onClick={downloadAudio}
                      size="sm"
                      variant="outline"
                      className="border-purple-500 text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/30"
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button
                      onClick={deleteAudio}
                      size="sm"
                      variant="outline"
                      className="border-red-500 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <audio
                    ref={audioRef}
                    src={formData.audioUrl}
                    onEnded={() => setIsPlaying(false)}
                    className="hidden"
                  />
                </div>
              )}
            </div>

            <div>
              <Label className="text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <Tag className="h-4 w-4" />
                Tags
              </Label>
              <div className="flex flex-wrap gap-2 mt-2 mb-2">
                {formData.tags.map(tag => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-sm"
                  >
                    #{tag}
                    <button
                      onClick={() => handleRemoveTag(tag)}
                      className="hover:text-purple-900 dark:hover:text-purple-100"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <Input
                placeholder="Adicionar tag... (pressione Enter)"
                className="text-sm dark:bg-slate-900 dark:border-slate-700"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    const input = e.currentTarget;
                    handleAddTag(input.value.trim());
                    input.value = '';
                  }
                }}
              />
            </div>

            {displayMode === "edit" ? (
              <div>
                <Label className="text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Conteúdo (Markdown suportado)
                </Label>
                <Textarea
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  placeholder="Escreva seus pensamentos... 

Suporte a Markdown:
# Título
## Subtítulo
**negrito** *itálico*
- Lista
> Citação
[[Link para outra nota]]
#tag"
                  rows={12}
                  className="text-sm font-mono dark:bg-slate-900 dark:border-slate-700"
                />
              </div>
            ) : (
              <div>
                <Label className="text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2 mb-2">
                  <Eye className="h-4 w-4" />
                  Preview
                </Label>
                <div 
                  className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 min-h-[300px] prose prose-sm dark:prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ __html: renderMarkdown(formData.content) }}
                />
              </div>
            )}

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="favorite"
                checked={formData.isFavorite}
                onChange={(e) => setFormData({...formData, isFavorite: e.target.checked})}
                className="rounded border-slate-300 dark:border-slate-700"
              />
              <Label htmlFor="favorite" className="text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2 cursor-pointer">
                <Star className="h-4 w-4 text-yellow-500" />
                Marcar como favorito
              </Label>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 mt-4">
            <Button onClick={handleAddEntry} className="bg-gradient-to-r from-purple-500 to-pink-600 w-full sm:w-auto">
              {editingId ? "Salvar Alterações" : "Criar Nota"}
            </Button>
            <Button 
              variant="outline" 
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
                setFormData({ title: "", content: "", mood: "neutro", tags: [], isFavorite: false, audioUrl: undefined });
                setAudioBlob(null);
                setRecordingTime(0);
              }} 
              className="w-full sm:w-auto dark:border-slate-700 dark:hover:bg-slate-800"
            >
              Cancelar
            </Button>
          </div>
        </Card>
      )}

      {/* Entries Display */}
      {filteredEntries.length > 0 ? (
        <div className={viewMode === "grid" 
          ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" 
          : "space-y-4"
        }>
          {filteredEntries.map((entry) => {
            const moodData = entry.mood ? moodIcons[entry.mood] : moodIcons.neutro;
            const MoodIcon = moodData.icon;

            return (
              <Card 
                key={entry.id} 
                className="p-4 sm:p-6 border-0 bg-white dark:bg-slate-800 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-3 gap-2">
                  <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                    <div className={`p-2 rounded-lg ${moodData.bg} flex-shrink-0`}>
                      <MoodIcon className={`h-4 w-4 sm:h-5 sm:w-5 ${moodData.color}`} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-base sm:text-xl font-bold text-slate-900 dark:text-white truncate">
                          {entry.title}
                        </h3>
                        {entry.isFavorite && (
                          <Star className="h-4 w-4 text-yellow-500 fill-yellow-500 flex-shrink-0" />
                        )}
                        {entry.audioUrl && (
                          <Volume2 className="h-4 w-4 text-purple-500 flex-shrink-0" />
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                        <Clock className="h-3 w-3" />
                        {entry.date.toLocaleDateString('pt-BR', { 
                          year: 'numeric', 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleFavorite(entry.id)}
                      className="p-2"
                    >
                      <Star className={`h-4 w-4 ${entry.isFavorite ? 'text-yellow-500 fill-yellow-500' : 'text-slate-400'}`} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEditEntry(entry)}
                      className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteEntry(entry.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/30 p-2"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {entry.tags && entry.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {entry.tags.map(tag => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium cursor-pointer hover:bg-blue-200 dark:hover:bg-blue-900/50"
                        onClick={() => setSelectedTag(tag)}
                      >
                        <Hash className="h-3 w-3" />
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {entry.audioUrl && (
                  <div className="mb-3 p-3 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border border-purple-200 dark:border-purple-800">
                    <div className="flex items-center gap-2">
                      <Volume2 className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                      <span className="text-xs font-medium text-purple-700 dark:text-purple-300">
                        Áudio anexado
                      </span>
                    </div>
                  </div>
                )}

                <div 
                  className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed prose prose-sm dark:prose-invert max-w-none line-clamp-6"
                  dangerouslySetInnerHTML={{ __html: renderMarkdown(entry.content) }}
                />
              </Card>
            );
          })}
        </div>
      ) : (
        <Card className="p-8 sm:p-12 border-0 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 text-center">
          {searchQuery || selectedTag ? (
            <>
              <Search className="h-12 w-12 sm:h-16 sm:w-16 mx-auto text-purple-400 mb-4" />
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">
                Nenhuma nota encontrada
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mb-4">
                Tente ajustar os filtros ou busca
              </p>
              <Button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedTag(null);
                }}
                variant="outline"
                className="w-full sm:w-auto"
              >
                Limpar Filtros
              </Button>
            </>
          ) : (
            <>
              <BookOpen className="h-12 w-12 sm:h-16 sm:w-16 mx-auto text-purple-400 mb-4" />
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">
                Seu diário está vazio
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mb-4">
                Comece a registrar seus pensamentos e reflexões
              </p>
              <Button
                onClick={() => setShowForm(true)}
                className="bg-gradient-to-r from-purple-500 to-pink-600 w-full sm:w-auto"
              >
                <Plus className="h-4 w-4 mr-2" />
                Criar Primeira Nota
              </Button>
            </>
          )}
        </Card>
      )}
    </div>
  );
}
