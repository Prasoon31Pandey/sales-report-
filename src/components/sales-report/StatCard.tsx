import { TrendingUp, type LucideIcon } from "lucide-react";

interface StatCardProps {
  variant: "green" | "yellow" | "purple";
  icon: LucideIcon;
  primary: { label: string; value: string };
  secondary?: { label: string; value: string }[];
  trend?: string;
}

const variantStyles = {
  green: { bg: "bg-statgreen", iconBg: "bg-white", iconColor: "text-statgreen-icon" },
  yellow: { bg: "bg-statyellow", iconBg: "bg-white", iconColor: "text-statyellow-icon" },
  purple: { bg: "bg-statpurple", iconBg: "bg-white", iconColor: "text-statpurple-icon" },
};

export const StatCard = ({ variant, icon: Icon, primary, secondary, trend = "+21.2%" }: StatCardProps) => {
  const s = variantStyles[variant];
  return (
    <div className={`relative ${s.bg} rounded-2xl p-4 min-h-[110px] flex items-start gap-3 overflow-hidden`}>
      <div className={`w-10 h-10 rounded-xl ${s.iconBg} ${s.iconColor} flex items-center justify-center shrink-0 shadow-sm`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        {secondary && secondary.length > 0 && (
          <div className="flex gap-3 text-[11px] text-foreground/70 mb-1">
            {secondary.map((sec) => (
              <div key={sec.label}>
                <div>{sec.label}</div>
                <div className="font-semibold text-foreground">{sec.value}</div>
              </div>
            ))}
          </div>
        )}
        <div className="text-xs text-foreground/70">{primary.label}</div>
        <div className="text-lg font-bold text-foreground">{primary.value}</div>
      </div>
      <div className="absolute right-3 top-3 flex items-center gap-1 text-[10px] text-emerald-600 font-medium">
        <TrendingUp className="w-3 h-3" />
        {trend}
        <span className="text-foreground/50 ml-1">vs Last month</span>
      </div>
    </div>
  );
};
