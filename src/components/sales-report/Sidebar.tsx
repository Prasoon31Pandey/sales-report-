import { AudioLines, Search, Home, Users, Briefcase, TrendingUp, ShoppingCart, Tag, Building2, RefreshCw, Calculator, FileBarChart, Settings } from "lucide-react";

const items = [
  { icon: Home, label: "Home" },
  { icon: Users, label: "Clients" },
  { icon: Briefcase, label: "Items" },
  { icon: TrendingUp, label: "Growth" },
  { icon: ShoppingCart, label: "Purchase" },
  { icon: Tag, label: "Sales" },
  { icon: Building2, label: "Expenses" },
];

const bottomItems = [
  { icon: RefreshCw, label: "Backup" },
  { icon: Calculator, label: "Accounting" },
  { icon: FileBarChart, label: "Report", active: true },
  { icon: Settings, label: "Settings" },
];

export const Sidebar = () => {
  return (
    <aside className="w-[60px] bg-sidebar text-sidebar-foreground flex flex-col items-center py-3 shrink-0 h-screen">
      <div className="text-sidebar-active mb-3">
        <AudioLines className="w-5 h-5" />
      </div>
      <button className="w-9 h-9 flex items-center justify-center rounded-md hover:bg-white/10 mb-2">
        <Search className="w-4 h-4" />
      </button>

      <nav className="flex flex-col gap-1 mt-2 flex-1">
        {items.map((it) => (
          <button key={it.label} className="w-12 flex flex-col items-center gap-0.5 py-2 rounded-md hover:bg-white/10 text-[10px]">
            <it.icon className="w-4 h-4" />
            <span>{it.label}</span>
          </button>
        ))}
      </nav>

      <nav className="flex flex-col gap-1 mb-2">
        {bottomItems.map((it) => (
          <button
            key={it.label}
            className={`w-12 flex flex-col items-center gap-0.5 py-2 rounded-md text-[10px] ${
              it.active ? "bg-sidebar-active text-white" : "hover:bg-white/10"
            }`}
          >
            <it.icon className="w-4 h-4" />
            <span>{it.label}</span>
          </button>
        ))}
      </nav>

      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 mt-1" />
    </aside>
  );
};
