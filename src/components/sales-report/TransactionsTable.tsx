import { Search, Filter, Printer, FileSpreadsheet, Share2, MoreVertical, Eye } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Transaction } from "./data";

interface Props {
  rows: Transaction[];
  onView: (t: Transaction) => void;
  onShare: (t: Transaction) => void;
  onPrint: (t: Transaction) => void;
}

const headers = ["Date", "Invoice No", "Party Name", "Transaction", "Payment...", "Amount", "Balance", "Due Date", "Status", "Actions"];

export const TransactionsTable = ({ rows, onView, onShare, onPrint }: Props) => {
  const [query, setQuery] = useState("");
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const filtered = rows.filter((r) =>
    [r.party, r.invoice, r.transaction, r.payment, r.status].join(" ").toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="bg-tablebg rounded-xl mt-5 p-3">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-sm font-semibold">Transactions</span>
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-foreground/50" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Transaction"
            className="h-7 pl-7 pr-3 text-xs rounded-full bg-white border border-border w-56 outline-none"
          />
        </div>
        <div className="ml-auto flex items-center gap-2 text-foreground/70">
          <button onClick={() => window.print()} className="hover:text-foreground"><Printer className="w-4 h-4" /></button>
          <button className="hover:text-foreground"><FileSpreadsheet className="w-4 h-4" /></button>
        </div>
      </div>

      <div className="bg-white rounded-lg overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border">
              {headers.map((h) => (
                <th key={h} className="px-3 py-2 text-left font-semibold text-foreground/80 whitespace-nowrap">
                  <span className="inline-flex items-center gap-1">
                    {h}
                    {h !== "Actions" && <Filter className="w-3 h-3 text-foreground/40" />}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={headers.length} className="px-3 py-8 text-center text-foreground/50">
                  No transactions match the current filters.
                </td>
              </tr>
            )}
            {filtered.map((r) => (
              <tr key={r.id} className="border-b border-border/60 last:border-0">
                <td className="px-3 py-2.5">{r.date}</td>
                <td className="px-3 py-2.5">{r.invoice}</td>
                <td className="px-3 py-2.5">{r.party}</td>
                <td className="px-3 py-2.5">{r.transaction}</td>
                <td className={`px-3 py-2.5 font-medium ${r.payment === "Cash" ? "text-cashgreen" : "text-creditred"}`}>{r.payment}</td>
                <td className="px-3 py-2.5">{r.amount}</td>
                <td className="px-3 py-2.5">{r.balance}</td>
                <td className="px-3 py-2.5">{r.due}</td>
                <td className={`px-3 py-2.5 font-medium ${r.status === "Paid" ? "text-paid" : "text-unpaid"}`}>{r.status}</td>
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-2 text-foreground/60 relative">
                    <button title="View" onClick={() => onView(r)} className="hover:text-foreground"><Eye className="w-3.5 h-3.5" /></button>
                    <button title="Share" onClick={() => onShare(r)} className="hover:text-foreground"><Share2 className="w-3.5 h-3.5" /></button>
                    <button title="Print" onClick={() => onPrint(r)} className="hover:text-foreground"><Printer className="w-3.5 h-3.5" /></button>
                    <button title="More" onClick={() => setOpenMenu(openMenu === r.id ? null : r.id)} className="hover:text-foreground">
                      <MoreVertical className="w-3.5 h-3.5" />
                    </button>
                    {openMenu === r.id && (
                      <div ref={menuRef} className="absolute right-0 top-6 z-20 bg-white border border-border rounded-lg shadow-lg py-1 min-w-[120px]">
                        <button onClick={() => { onView(r); setOpenMenu(null); }} className="block w-full text-left px-3 py-1.5 text-xs hover:bg-secondary">View</button>
                        <button onClick={() => { onShare(r); setOpenMenu(null); }} className="block w-full text-left px-3 py-1.5 text-xs hover:bg-secondary">Share</button>
                        <button onClick={() => { onPrint(r); setOpenMenu(null); }} className="block w-full text-left px-3 py-1.5 text-xs hover:bg-secondary">Print</button>
                        <button onClick={() => setOpenMenu(null)} className="block w-full text-left px-3 py-1.5 text-xs hover:bg-secondary text-destructive">Delete</button>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
