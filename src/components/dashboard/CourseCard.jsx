import { BookOpen, Users, FileText } from "lucide-react";

export default function CourseCard({ course, showProgress = true }) {
  const colors = ["bg-coral", "bg-peach", "bg-mint", "bg-purple"];
  const colorIndex = course.id % colors.length;

  return (
    <div className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border hover:shadow-md transition-shadow">
      <div className={`w-12 h-12 ${colors[colorIndex]} rounded-xl flex items-center justify-center flex-shrink-0`}>
        <BookOpen className="w-6 h-6 text-foreground/80" />
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-sm truncate">{course.name}</h4>
        {showProgress && (
          <div className="mt-2">
            <div className="course-progress-bar">
              <div
                className={`h-full ${colors[colorIndex]} rounded-full transition-all`}
                style={{ width: `${course.progress}%` }}
              />
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center gap-4 text-xs text-muted-foreground flex-shrink-0">
        <div className="flex items-center gap-1">
          <BookOpen className="w-3 h-3" />
          <span>{course.lessons}</span>
        </div>
        <div className="flex items-center gap-1">
          <FileText className="w-3 h-3" />
          <span>{course.assignments}</span>
        </div>
        <div className="flex items-center gap-1">
          <Users className="w-3 h-3" />
          <span>{course.tests}</span>
        </div>
      </div>
    </div>
  );
}
