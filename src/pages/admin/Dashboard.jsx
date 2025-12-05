import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import StatCard from "@/components/dashboard/StatCard";
import { Users, BookOpen, GraduationCap, School, TrendingUp, Calendar } from "lucide-react";

const recentActivities = [
  { id: 1, action: "User baru ditambahkan", user: "John Doe", time: "2 menit lalu" },
  { id: 2, action: "Kelas baru dibuat", user: "Admin", time: "15 menit lalu" },
  { id: 3, action: "Modul diperbarui", user: "Mentor A", time: "1 jam lalu" },
  { id: 4, action: "Quiz ditambahkan", user: "Mentor B", time: "2 jam lalu" },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard Admin</h1>
        <p className="text-muted-foreground">Selamat datang di panel admin</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Users"
          value="156"
          subtitle="12 baru bulan ini"
          icon={Users}
          variant="coral"
          progress={75}
        />
        <StatCard
          title="Total Mentor"
          value="24"
          subtitle="5 aktif mengajar"
          icon={GraduationCap}
          variant="peach"
          progress={60}
        />
        <StatCard
          title="Total Kelas"
          value="18"
          subtitle="8 kelas aktif"
          icon={School}
          variant="mint"
          progress={44}
        />
        <StatCard
          title="Total Modul"
          value="86"
          subtitle="15 modul baru"
          icon={BookOpen}
          variant="purple"
          progress={82}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Aktivitas Terbaru
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"
              >
                <div>
                  <p className="font-medium text-sm">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">oleh {activity.user}</p>
                </div>
                <span className="text-xs text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Statistik Bulanan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">User Baru</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-3/4 bg-coral rounded-full" />
                  </div>
                  <span className="text-sm font-medium">12</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Kelas Aktif</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-1/2 bg-peach rounded-full" />
                  </div>
                  <span className="text-sm font-medium">8</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Quiz Selesai</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-4/5 bg-mint rounded-full" />
                  </div>
                  <span className="text-sm font-medium">156</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Modul Ditambah</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-2/5 bg-purple rounded-full" />
                  </div>
                  <span className="text-sm font-medium">15</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
