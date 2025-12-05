import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import StatCard from "@/components/dashboard/StatCard";
import CourseCard from "@/components/dashboard/CourseCard";
import CalendarWidget from "@/components/dashboard/CalendarWidget";
import UpcomingEvents from "@/components/dashboard/UpcomingEvents";
import { BookOpen, ClipboardList, FileCheck, Play, BookOpenCheck } from "lucide-react";

const courses = [
  { id: 1, name: "Web Design : From Figma to Website", progress: 75, lessons: 15, assignments: 6, tests: 3 },
  { id: 2, name: "HTML Basics", progress: 45, lessons: 15, assignments: 6, tests: 3 },
  { id: 3, name: "Data with Python", progress: 60, lessons: 15, assignments: 6, tests: 3 },
  { id: 4, name: "JavaScript Fundamentals", progress: 30, lessons: 15, assignments: 6, tests: 3 },
];

export default function StudentDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("active");

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <Card className="bg-card border-border overflow-hidden">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-coral rounded-xl flex items-center justify-center">
                <BookOpenCheck className="w-6 h-6 text-foreground/80" />
              </div>
              <div>
                <h3 className="font-semibold">The Name of the course</h3>
                <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3 h-3" /> 15
                  </span>
                  <span className="flex items-center gap-1">
                    <ClipboardList className="w-3 h-3" /> 6
                  </span>
                  <span className="flex items-center gap-1">
                    <FileCheck className="w-3 h-3" /> 3
                  </span>
                </div>
              </div>
            </div>
            <Button size="sm" className="gap-2">
              <Play className="w-4 h-4" />
              Resume
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Status</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard
                title="Lessons"
                value="42"
                subtitle="of 73 completed"
                icon={BookOpen}
                variant="coral"
                progress={58}
              />
              <StatCard
                title="Assignments"
                value="08"
                subtitle="of 24 completed"
                icon={ClipboardList}
                variant="peach"
                progress={33}
              />
              <StatCard
                title="Tests"
                value="03"
                subtitle="of 15 completed"
                icon={FileCheck}
                variant="mint"
                progress={20}
              />
            </div>
          </div>

          {/* My Courses */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">My Courses</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTab("active")}
                  className={`px-4 py-1.5 text-sm rounded-full transition-colors ${
                    activeTab === "active"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Active
                </button>
                <button
                  onClick={() => setActiveTab("completed")}
                  className={`px-4 py-1.5 text-sm rounded-full transition-colors ${
                    activeTab === "completed"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Completed
                </button>
              </div>
            </div>

            <Card className="border-border">
              <CardContent className="p-4 space-y-3">
                <div className="grid grid-cols-12 text-xs text-muted-foreground px-4 pb-2 border-b border-border">
                  <span className="col-span-1">#</span>
                  <span className="col-span-5">Course Name</span>
                  <span className="col-span-3">Completed</span>
                  <span className="col-span-3">Status</span>
                </div>
                {courses.map((course, index) => (
                  <CourseCard key={course.id} course={course} index={index + 1} />
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <CalendarWidget />
          <UpcomingEvents />
        </div>
      </div>
    </div>
  );
}
