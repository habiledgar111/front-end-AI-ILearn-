import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import StatCard from "@/components/dashboard/StatCard";
import CalendarWidget from "@/components/dashboard/CalendarWidget";
import { useAuth } from "@/contexts/AuthContext";
import { Users, BookOpen, FileQuestion, ClipboardList, TrendingUp } from "lucide-react";

const recentScores = [
  { id: 1, student: "Sarah Student", quiz: "Quiz Web Development", score: 85, date: "2024-01-15" },
  { id: 2, student: "Mike Johnson", quiz: "Quiz HTML & CSS", score: 92, date: "2024-01-14" },
  { id: 3, student: "Anna Lee", quiz: "Quiz JavaScript", score: 78, date: "2024-01-13" },
  { id: 4, student: "David Kim", quiz: "Quiz Web Development", score: 88, date: "2024-01-12" },
];

export default function MentorDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard Mentor</h1>
        <p className="text-muted-foreground">Selamat datang, {user?.name}!</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Siswa"
          value="48"
          subtitle="di semua kelas"
          icon={Users}
          variant="coral"
          progress={80}
        />
        <StatCard
          title="Kelas Aktif"
          value="3"
          subtitle="kelas yang diajar"
          icon={BookOpen}
          variant="peach"
          progress={100}
        />
        <StatCard
          title="Total Modul"
          value="24"
          subtitle="modul dibuat"
          icon={FileQuestion}
          variant="mint"
          progress={65}
        />
        <StatCard
          title="Quiz Dibuat"
          value="12"
          subtitle="quiz aktif"
          icon={ClipboardList}
          variant="purple"
          progress={75}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Scores */}
        <div className="lg:col-span-2">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Skor Terbaru
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentScores.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-secondary/50"
                >
                  <div>
                    <p className="font-medium">{item.student}</p>
                    <p className="text-sm text-muted-foreground">{item.quiz}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-primary">{item.score}%</p>
                    <p className="text-xs text-muted-foreground">{item.date}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Calendar */}
        <div>
          <CalendarWidget />
        </div>
      </div>
    </div>
  );
}
