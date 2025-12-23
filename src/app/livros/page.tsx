"use client";

import { useState, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  BookOpen,
  Upload,
  Trash2,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
  BookMarked,
  Star,
  Clock,
  TrendingUp,
  Search,
  Filter,
  Plus,
} from "lucide-react";

interface Book {
  id: string;
  title: string;
  author: string;
  pdfUrl: string;
  totalPages: number;
  currentPage: number;
  progress: number;
  dateAdded: string;
  lastRead?: string;
  favorite: boolean;
  category: string;
  notes: string;
}

export default function LivrosPage() {
  const [books, setBooks] = useState<Book[]>([
    {
      id: "1",
      title: "O Poder do Hábito",
      author: "Charles Duhigg",
      pdfUrl: "",
      totalPages: 408,
      currentPage: 156,
      progress: 38,
      dateAdded: "2024-01-15",
      lastRead: "2024-01-20",
      favorite: true,
      category: "Desenvolvimento Pessoal",
      notes: "Livro interessante sobre formação de hábitos",
    },
  ]);

  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isReading, setIsReading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form states
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    totalPages: 0,
    category: "",
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === "application/pdf") {
      const url = URL.createObjectURL(file);
      // Aqui você pode usar uma biblioteca como pdf.js para contar páginas
      // Por simplicidade, vamos usar o valor do input
      console.log("PDF carregado:", file.name);
    }
  };

  const addBook = () => {
    if (!newBook.title || !newBook.author || !newBook.totalPages) {
      alert("Preencha todos os campos obrigatórios");
      return;
    }

    const book: Book = {
      id: Date.now().toString(),
      title: newBook.title,
      author: newBook.author,
      pdfUrl: "",
      totalPages: newBook.totalPages,
      currentPage: 0,
      progress: 0,
      dateAdded: new Date().toISOString().split("T")[0],
      favorite: false,
      category: newBook.category || "Sem categoria",
      notes: "",
    };

    setBooks([...books, book]);
    setShowAddModal(false);
    setNewBook({ title: "", author: "", totalPages: 0, category: "" });
  };

  const deleteBook = (id: string) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const toggleFavorite = (id: string) => {
    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, favorite: !book.favorite } : book
      )
    );
  };

  const updateProgress = (id: string, page: number) => {
    setBooks(
      books.map((book) => {
        if (book.id === id) {
          const progress = Math.round((page / book.totalPages) * 100);
          return {
            ...book,
            currentPage: page,
            progress,
            lastRead: new Date().toISOString().split("T")[0],
          };
        }
        return book;
      })
    );
  };

  const openReader = (book: Book) => {
    setSelectedBook(book);
    setIsReading(true);
  };

  const closeReader = () => {
    setIsReading(false);
    setSelectedBook(null);
  };

  const nextPage = () => {
    if (selectedBook && selectedBook.currentPage < selectedBook.totalPages) {
      const newPage = selectedBook.currentPage + 1;
      updateProgress(selectedBook.id, newPage);
      setSelectedBook({ ...selectedBook, currentPage: newPage });
    }
  };

  const prevPage = () => {
    if (selectedBook && selectedBook.currentPage > 1) {
      const newPage = selectedBook.currentPage - 1;
      updateProgress(selectedBook.id, newPage);
      setSelectedBook({ ...selectedBook, currentPage: newPage });
    }
  };

  const goToPage = (page: number) => {
    if (selectedBook && page >= 0 && page <= selectedBook.totalPages) {
      updateProgress(selectedBook.id, page);
      setSelectedBook({ ...selectedBook, currentPage: page });
    }
  };

  // Filtros
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      filterCategory === "all" || book.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = Array.from(new Set(books.map((book) => book.category)));

  // Estatísticas
  const totalBooks = books.length;
  const booksInProgress = books.filter(
    (b) => b.progress > 0 && b.progress < 100
  ).length;
  const booksCompleted = books.filter((b) => b.progress === 100).length;
  const averageProgress =
    books.length > 0
      ? Math.round(
          books.reduce((acc, book) => acc + book.progress, 0) / books.length
        )
      : 0;

  // Leitor de PDF
  if (isReading && selectedBook) {
    return (
      <div className="fixed inset-0 bg-slate-900 z-50 flex flex-col">
        {/* Header do Leitor */}
        <div className="bg-slate-800 border-b border-slate-700 p-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={closeReader}
                className="text-white hover:bg-slate-700"
              >
                <X className="h-5 w-5" />
              </Button>
              <div>
                <h2 className="text-lg font-bold text-white">
                  {selectedBook.title}
                </h2>
                <p className="text-sm text-slate-400">{selectedBook.author}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-sm text-slate-300">
                Página {selectedBook.currentPage} de {selectedBook.totalPages}
              </div>
              <div className="w-32">
                <Progress value={selectedBook.progress} className="h-2" />
              </div>
              <div className="text-sm font-medium text-white">
                {selectedBook.progress}%
              </div>
            </div>
          </div>
        </div>

        {/* Área de Leitura */}
        <div className="flex-1 flex items-center justify-center bg-slate-800 p-8">
          <div className="max-w-4xl w-full bg-white rounded-lg shadow-2xl p-12 min-h-[600px] flex items-center justify-center">
            <div className="text-center space-y-4">
              <BookOpen className="h-24 w-24 text-slate-300 mx-auto" />
              <p className="text-slate-600 text-lg">
                Visualizador de PDF em desenvolvimento
              </p>
              <p className="text-slate-500 text-sm">
                Página {selectedBook.currentPage} de {selectedBook.totalPages}
              </p>
              <div className="pt-4">
                <Input
                  type="number"
                  min="1"
                  max={selectedBook.totalPages}
                  value={selectedBook.currentPage}
                  onChange={(e) => goToPage(parseInt(e.target.value) || 1)}
                  className="w-32 mx-auto text-center"
                  placeholder="Ir para página"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Controles de Navegação */}
        <div className="bg-slate-800 border-t border-slate-700 p-4">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-4">
            <Button
              variant="outline"
              size="lg"
              onClick={prevPage}
              disabled={selectedBook.currentPage <= 1}
              className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
            >
              <ChevronLeft className="h-5 w-5 mr-2" />
              Anterior
            </Button>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => goToPage(1)}
                className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
              >
                Início
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => goToPage(selectedBook.totalPages)}
                className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
              >
                Fim
              </Button>
            </div>

            <Button
              variant="outline"
              size="lg"
              onClick={nextPage}
              disabled={selectedBook.currentPage >= selectedBook.totalPages}
              className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
            >
              Próxima
              <ChevronRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Biblioteca de Livros
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Gerencie seus PDFs e acompanhe seu progresso de leitura
          </p>
        </div>
        <Button
          onClick={() => setShowAddModal(true)}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Adicionar Livro
        </Button>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6 border-0 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/30 dark:to-purple-900/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-700 dark:text-purple-300 font-medium">
                Total de Livros
              </p>
              <h3 className="text-3xl font-bold text-purple-900 dark:text-purple-100 mt-2">
                {totalBooks}
              </h3>
            </div>
            <BookMarked className="h-10 w-10 text-purple-600 dark:text-purple-400" />
          </div>
        </Card>

        <Card className="p-6 border-0 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-700 dark:text-blue-300 font-medium">
                Em Progresso
              </p>
              <h3 className="text-3xl font-bold text-blue-900 dark:text-blue-100 mt-2">
                {booksInProgress}
              </h3>
            </div>
            <Clock className="h-10 w-10 text-blue-600 dark:text-blue-400" />
          </div>
        </Card>

        <Card className="p-6 border-0 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-700 dark:text-green-300 font-medium">
                Concluídos
              </p>
              <h3 className="text-3xl font-bold text-green-900 dark:text-green-100 mt-2">
                {booksCompleted}
              </h3>
            </div>
            <BookOpen className="h-10 w-10 text-green-600 dark:text-green-400" />
          </div>
        </Card>

        <Card className="p-6 border-0 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/30 dark:to-orange-900/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-orange-700 dark:text-orange-300 font-medium">
                Progresso Médio
              </p>
              <h3 className="text-3xl font-bold text-orange-900 dark:text-orange-100 mt-2">
                {averageProgress}%
              </h3>
            </div>
            <TrendingUp className="h-10 w-10 text-orange-600 dark:text-orange-400" />
          </div>
        </Card>
      </div>

      {/* Filtros e Busca */}
      <Card className="p-4 border-0 bg-white dark:bg-slate-800">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Buscar por título ou autor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
            >
              <option value="all">Todas Categorias</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
            >
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>

      {/* Lista de Livros */}
      <div
        className={
          viewMode === "grid"
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            : "space-y-4"
        }
      >
        {filteredBooks.map((book) => (
          <Card
            key={book.id}
            className="p-6 border-0 bg-white dark:bg-slate-800 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {book.title}
                  </h3>
                  <button
                    onClick={() => toggleFavorite(book.id)}
                    className="text-yellow-500 hover:scale-110 transition-transform"
                  >
                    <Star
                      className={`h-5 w-5 ${
                        book.favorite ? "fill-yellow-500" : ""
                      }`}
                    />
                  </button>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {book.author}
                </p>
                <div className="mt-2 inline-block px-2 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs font-medium">
                  {book.category}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-slate-600 dark:text-slate-400">
                    Progresso
                  </span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {book.progress}%
                  </span>
                </div>
                <Progress value={book.progress} className="h-2" />
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Página {book.currentPage} de {book.totalPages}
                </p>
              </div>

              {book.lastRead && (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Última leitura: {new Date(book.lastRead).toLocaleDateString()}
                </p>
              )}

              <div className="flex gap-2 pt-2">
                <Button
                  onClick={() => openReader(book)}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Ler
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => deleteBook(book.id)}
                  className="border-red-300 text-red-600 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-950/30"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <Card className="p-12 border-0 bg-white dark:bg-slate-800 text-center">
          <BookOpen className="h-16 w-16 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-600 dark:text-slate-400">
            Nenhum livro encontrado
          </p>
        </Card>
      )}

      {/* Modal Adicionar Livro */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md p-6 bg-white dark:bg-slate-800">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Adicionar Livro
              </h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowAddModal(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Título *</Label>
                <Input
                  id="title"
                  value={newBook.title}
                  onChange={(e) =>
                    setNewBook({ ...newBook, title: e.target.value })
                  }
                  placeholder="Digite o título do livro"
                />
              </div>

              <div>
                <Label htmlFor="author">Autor *</Label>
                <Input
                  id="author"
                  value={newBook.author}
                  onChange={(e) =>
                    setNewBook({ ...newBook, author: e.target.value })
                  }
                  placeholder="Digite o nome do autor"
                />
              </div>

              <div>
                <Label htmlFor="pages">Total de Páginas *</Label>
                <Input
                  id="pages"
                  type="number"
                  value={newBook.totalPages || ""}
                  onChange={(e) =>
                    setNewBook({
                      ...newBook,
                      totalPages: parseInt(e.target.value) || 0,
                    })
                  }
                  placeholder="Digite o número de páginas"
                />
              </div>

              <div>
                <Label htmlFor="category">Categoria</Label>
                <Input
                  id="category"
                  value={newBook.category}
                  onChange={(e) =>
                    setNewBook({ ...newBook, category: e.target.value })
                  }
                  placeholder="Ex: Ficção, Desenvolvimento Pessoal..."
                />
              </div>

              <div>
                <Label htmlFor="pdf">Arquivo PDF (opcional)</Label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <Button
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Fazer Upload do PDF
                </Button>
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1"
                >
                  Cancelar
                </Button>
                <Button
                  onClick={addBook}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                >
                  Adicionar
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
