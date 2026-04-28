import { ChevronLeft, ChevronDown, FileText } from "lucide-react";
import { useState } from "react";

type Group = { title: string; count: number; items: string[] };

const groups: Group[] = [
  { title: "Party Report", count: 2, items: ["Party Statement", "All Parties", "Party Report By It...", "Party Wise Profit..."] },
  { title: "Stock Report", count: 2, items: ["Stock Summary", "Low Stock Summ...", "Stock Details"] },
  { title: "Expenses Report", count: 2, items: ["Expense", "Expense Categor...", "Expense Item Rep..."] },
  { title: "GST Report", count: 2, items: ["GSTR 1", "GSTR 2", "GSTR 3 B", "Party Wise Profit...", "GSTR 9", "Sale Summary By..."] },
  { title: "Sales & Purcha...", count: 2, items: ["Sales Report", "Sales order Report", "Purchase Report", "Purchase Order r...", "Sales & Purchase..."] },
  { title: "Transaction", count: 2, items: ["All Transaction"] },
];

export const ReportPanel = ({
  activeItem = "Sales Report",
  onSelect,
  onCollapse,
}: {
  activeItem?: string;
  onSelect?: (item: string) => void;
  onCollapse?: () => void;
}) => {
  const [open, setOpen] = useState<Record<string, boolean>>({
    "Sales & Purcha...": true,
  });

  return (
    <aside className="w-[220px] bg-reportpanel border-r border-reportpanel-border h-full overflow-y-auto shrink-0">
      <div className="flex items-center justify-between px-3 py-3 sticky top-0 bg-reportpanel border-b border-reportpanel-border">
        <h2 className="font-semibold text-foreground">Report</h2>
        <button onClick={onCollapse} className="p-1 hover:bg-black/5 rounded">
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>

      <div className="px-2 py-2 space-y-1">
        {groups.map((g) => {
          const isOpen = !!open[g.title];
          return (
            <div key={g.title}>
              <button
                onClick={() => setOpen((s) => ({ ...s, [g.title]: !s[g.title] }))}
                className="w-full flex items-center gap-2 px-2 py-1.5 text-sm font-medium hover:bg-black/5 rounded"
              >
                <FileText className="w-3.5 h-3.5 text-foreground/70" />
                <span className="flex-1 text-left truncate">{g.title}</span>
                <span className="w-4 h-4 rounded-full bg-emerald-500 text-white text-[10px] flex items-center justify-center">
                  {g.count}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isOpen ? "" : "-rotate-90"}`} />
              </button>
              {isOpen && (
                <ul className="pl-7 py-1 space-y-0.5">
                  {g.items.map((it) => {
                    const active = it === activeItem;
                    return (
                      <li key={it}>
                        <button
                          onClick={() => onSelect?.(it)}
                          className={`w-full text-left text-xs px-2 py-1 rounded flex items-center gap-1.5 ${
                            active ? "bg-topbar text-white" : "text-foreground/80 hover:bg-black/5"
                          }`}
                        >
                          <span className="text-[10px]">▦</span>
                          <span className="truncate">{it}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
};
