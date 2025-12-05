import { cn } from "@/lib/utils";

export default function StatCard({ title, value, subtitle, icon: Icon, variant = "coral", progress = 50 }) {
  const variants = {
    coral: "stat-card-coral",
    peach: "stat-card-peach",
    mint: "stat-card-mint",
    purple: "stat-card-purple",
  };

  const iconColors = {
    coral: "text-coral",
    peach: "text-peach",
    mint: "text-mint",
    purple: "text-purple",
  };

  const progressColors = {
    coral: "stroke-coral",
    peach: "stroke-peach",
    mint: "stroke-mint",
    purple: "stroke-purple",
  };

  const circumference = 2 * Math.PI * 20;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className={cn("stat-card", variants[variant])}>
      <div className="flex items-start justify-between">
        <div>
          {Icon && (
            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center bg-card/50 mb-3", iconColors[variant])}>
              <Icon className="w-5 h-5" />
            </div>
          )}
          <p className="text-3xl font-bold text-foreground">{value}</p>
          <p className="text-sm font-medium text-foreground mt-1">{title}</p>
          {subtitle && (
            <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
          )}
        </div>

        {/* Progress Ring */}
        <div className="progress-ring">
          <svg width="50" height="50" className="-rotate-90">
            <circle
              cx="25"
              cy="25"
              r="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              className="text-card/50"
            />
            <circle
              cx="25"
              cy="25"
              r="20"
              fill="none"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className={progressColors[variant]}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold">
            {progress}%
          </span>
        </div>
      </div>
    </div>
  );
}
