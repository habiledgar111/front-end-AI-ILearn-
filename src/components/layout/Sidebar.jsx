import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  GraduationCap,
  FileQuestion,
  ClipboardList,
  Settings,
  HelpCircle,
  LogOut,
  X,
  School,
  BarChart3,
  User,
} from "lucide-react";

const menuItems = {
  admin: [
    { icon: LayoutDashboard, label: "Dashboard", path: "/admin/dashboard" },
    { icon: Users, label: "Users", path: "/admin/users" },
    { icon: School, label: "Kelas", path: "/admin/classes" },
    { icon: GraduationCap, label: "Siswa", path: "/admin/students" },
    { icon: BookOpen, label: "Modul", path: "/admin/modules" },
    { icon: FileQuestion, label: "Soal", path: "/admin/questions" },
    { icon: ClipboardList, label: "Quiz", path: "/admin/quizzes" },
  ],
  mentor: [
    { icon: LayoutDashboard, label: "Dashboard", path: "/mentor/dashboard" },
    { icon: School, label: "Kelas", path: "/mentor/classes" },
    { icon: GraduationCap, label: "Siswa", path: "/mentor/students" },
    { icon: BookOpen, label: "Modul", path: "/mentor/modules" },
    { icon: FileQuestion, label: "Soal", path: "/mentor/questions" },
    { icon: ClipboardList, label: "Quiz", path: "/mentor/quizzes" },
    { icon: BarChart3, label: "Skor", path: "/mentor/scores" },
    { icon: User, label: "Profil", path: "/mentor/profile" },
  ],
  student: [
    { icon: LayoutDashboard, label: "Dashboard", path: "/student/dashboard" },
    { icon: BookOpen, label: "Modul", path: "/student/modules" },
    { icon: ClipboardList, label: "Quiz", path: "/student/quiz" },
    { icon: User, label: "Profil", path: "/student/profile" },
  ],
};

const bottomMenu = [
  { icon: HelpCircle, label: "FAQ", path: "#" },
];

export default function Sidebar({ open, onClose }) {
  const location = useLocation();
  const { user, logout } = useAuth();

  const items = menuItems[user?.role] || [];

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-full w-72 bg-sidebar border-r border-sidebar-border transform transition-transform duration-300 ease-in-out lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between h-16 px-6 border-b border-sidebar-border">
            <Link to={`/${user?.role}/dashboard`} className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">EduLMS</span>
            </Link>
            <button
              onClick={onClose}
              className="lg:hidden p-2 rounded-lg hover:bg-sidebar-accent"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {items.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={cn(
                    "sidebar-link",
                    isActive && "sidebar-link-active"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Bottom menu */}
          <div className="px-4 py-4 border-t border-sidebar-border space-y-2">
            {bottomMenu.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className="sidebar-link"
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
            <button
              onClick={logout}
              className="sidebar-link w-full text-destructive hover:bg-destructive/10 hover:text-destructive"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
