import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Search, TrendingUp, TrendingDown, Trophy } from "lucide-react";

const scoresData = [
  { id: 1, student: "Sarah Student", email: "sarah@student.com", className: "Web Development Dasar", quizTitle: "Quiz HTML & CSS", score: 92, maxScore: 100, date: "2024-01-15", status: "passed" },
  { id: 2, student: "Mike Johnson", email: "mike@student.com", className: "JavaScript Advanced", quizTitle: "Quiz JavaScript", score: 78, maxScore: 100, date: "2024-01-14", status: "passed" },
  { id: 3, student: "Anna Lee", email: "anna@student.com", className: "Web Development Dasar", quizTitle: "Quiz Web Development", score: 45, maxScore: 100, date: "2024-01-13", status: "failed" },
  { id: 4, student: "David Kim", email: "david@student.com", className: "React Fundamentals", quizTitle: "Quiz React Basics", score: 88, maxScore: 100, date: "2024-01-12", status: "passed" },
  { id: 5, student: "Emma Wilson", email: "emma@student.com", className: "Web Development Dasar", quizTitle: "Quiz CSS Styling", score: 95, maxScore: 100, date: "2024-01-11", status: "passed" },
];

const topStudents = [
  { name: "Emma Wilson", avgScore: 95 },
  { name: "Sarah Student", avgScore: 92 },
  { name: "David Kim", avgScore: 88 },
];

export default function MentorScores() {
  const [search, setSearch] = useState("");
  const [filterClass, setFilterClass] = useState("all");

  const filteredScores = scoresData.filter((item) => {
    const matchSearch =
      item.student.toLowerCase().includes(search.toLowerCase()) ||
      item.quizTitle.toLowerCase().includes(search.toLowerCase());
    const matchClass = filterClass === "all" || item.className === filterClass;
    return matchSearch && matchClass;
  });

  const avgScore = Math.round(
    filteredScores.reduce((acc, curr) => acc + curr.score, 0) / filteredScores.length
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Skor Siswa</h1>
        <p className="text-muted-foreground">Lihat hasil quiz siswa Anda</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-border">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Rata-rata Skor</p>
                <p className="text-3xl font-bold text-primary">{avgScore}%</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Quiz Dikerjakan</p>
                <p className="text-3xl font-bold">{scoresData.length}</p>
              </div>
              <div className="w-12 h-12 bg-mint/20 rounded-xl flex items-center justify-center">
                <Trophy className="w-6 h-6 text-mint" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Siswa Lulus</p>
                <p className="text-3xl font-bold">
                  {scoresData.filter((s) => s.status === "passed").length}/{scoresData.length}
                </p>
              </div>
              <div className="w-12 h-12 bg-peach/20 rounded-xl flex items-center justify-center">
                <TrendingDown className="w-6 h-6 text-peach" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scores Table */}
        <div className="lg:col-span-2">
          <Card className="border-border">
            <CardHeader className="pb-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <CardTitle>Daftar Skor</CardTitle>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Cari..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="pl-10 w-40"
                    />
                  </div>
                  <Select value={filterClass} onValueChange={setFilterClass}>
                    <SelectTrigger className="w-44">
                      <SelectValue placeholder="Filter kelas" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Semua Kelas</SelectItem>
                      <SelectItem value="Web Development Dasar">Web Development Dasar</SelectItem>
                      <SelectItem value="JavaScript Advanced">JavaScript Advanced</SelectItem>
                      <SelectItem value="React Fundamentals">React Fundamentals</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {filteredScores.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-secondary/50"
                >
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                        {item.student.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{item.student}</p>
                      <p className="text-xs text-muted-foreground">{item.quizTitle}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge variant="secondary">{item.className}</Badge>
                    <div className="text-right">
                      <p className={`text-xl font-bold ${item.score >= 70 ? "text-mint" : "text-destructive"}`}>
                        {item.score}%
                      </p>
                      <p className="text-xs text-muted-foreground">{item.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Top Students */}
        <div>
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-peach" />
                Top Siswa
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {topStudents.map((student, index) => (
                <div
                  key={student.name}
                  className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      index === 0 ? "bg-peach text-foreground" :
                      index === 1 ? "bg-muted text-foreground" :
                      "bg-coral/50 text-foreground"
                    }`}>
                      {index + 1}
                    </div>
                    <span className="font-medium">{student.name}</span>
                  </div>
                  <span className="font-bold text-primary">{student.avgScore}%</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
