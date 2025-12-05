import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, BookOpen, Clock, FileText, ChevronRight } from "lucide-react";

const modules = [
  {
    id: 1,
    title: "Pengenalan Web Development",
    description: "Memahami dasar-dasar web development dan teknologi yang digunakan",
    className: "Web Design",
    materials: 5,
    duration: "2 jam",
    status: "completed",
    progress: 100,
  },
  {
    id: 2,
    title: "HTML Fundamental",
    description: "Mempelajari struktur dasar HTML dan elemen-elemen penting",
    className: "HTML Basics",
    materials: 8,
    duration: "3 jam",
    status: "in_progress",
    progress: 60,
  },
  {
    id: 3,
    title: "CSS Styling",
    description: "Mendesain tampilan website dengan CSS",
    className: "Web Design",
    materials: 10,
    duration: "4 jam",
    status: "in_progress",
    progress: 30,
  },
  {
    id: 4,
    title: "JavaScript Basics",
    description: "Dasar-dasar pemrograman JavaScript untuk web",
    className: "JavaScript Fundamentals",
    materials: 12,
    duration: "5 jam",
    status: "not_started",
    progress: 0,
  },
];

export default function StudentModules() {
  const [search, setSearch] = useState("");

  const filteredModules = modules.filter(
    (module) =>
      module.title.toLowerCase().includes(search.toLowerCase()) ||
      module.className.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusBadge = (status) => {
    const variants = {
      completed: { label: "Selesai", className: "bg-mint/20 text-mint border-mint/30" },
      in_progress: { label: "Sedang Belajar", className: "bg-peach/20 text-peach border-peach/30" },
      not_started: { label: "Belum Mulai", className: "bg-muted text-muted-foreground" },
    };
    return variants[status];
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Modul Pembelajaran</h1>
          <p className="text-muted-foreground">Pelajari materi sesuai dengan kelas Anda</p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Cari modul..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredModules.map((module) => {
          const statusBadge = getStatusBadge(module.status);
          return (
            <Link key={module.id} to={`/student/modules/${module.id}`}>
              <Card className="border-border hover:shadow-lg transition-all duration-300 cursor-pointer group">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-primary" />
                    </div>
                    <Badge variant="outline" className={statusBadge.className}>
                      {statusBadge.label}
                    </Badge>
                  </div>

                  <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                    {module.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {module.description}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      {module.materials} Materi
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {module.duration}
                    </span>
                  </div>

                  {module.progress > 0 && (
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{module.progress}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all"
                          style={{ width: `${module.progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                    <Badge variant="secondary">{module.className}</Badge>
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
