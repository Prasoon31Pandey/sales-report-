import { Calendar, X } from "lucide-react";
import { Dropdown } from "./Dropdown";
import { TRANSACTION_TYPES, PAYMENT_TYPES, USERS, FIRMS, DATE_PRESETS } from "./data";

export interface Filters {
  transaction: string;
  payment: string;
  user: string;
  firm: string;
  preset: string;
  from: string; // yyyy-mm-dd
  to: string;
}

interface Props {
  filters: Filters;
  setFilters: (f: Filters) => void;
  onReset: () => void;
}

export const FilterBar = ({ filters, setFilters, onReset }: Props) => {
  const set = <K extends keyof Filters>(k: K, v: Filters[K]) => setFilters({ ...filters, [k]: v });

  return (
    <div className="flex flex-wrap items-center gap-2 mt-4">
      <span className="text-sm font-medium text-foreground mr-1">Filter by:</span>
      <Dropdown value={filters.transaction} options={TRANSACTION_TYPES} onChange={(v) => set("transaction", v)} />
      <Dropdown value={filters.payment} options={PAYMENT_TYPES} onChange={(v) => set("payment", v)} />
      <Dropdown value={filters.user} options={USERS} onChange={(v) => set("user", v)} />
      <Dropdown value={filters.firm} options={FIRMS} onChange={(v) => set("firm", v)} />
      <Dropdown value={filters.preset} options={DATE_PRESETS} onChange={(v) => set("preset", v)} />

      <div className="h-8 px-3 rounded-full border border-border bg-white text-xs flex items-center gap-2 ml-1">
        <Calendar className="w-3.5 h-3.5" />
        <input
          type="date"
          value={filters.from}
          onChange={(e) => set("from", e.target.value)}
          className="bg-transparent outline-none text-xs"
        />
        <span className="text-foreground/50">to</span>
        <input
          type="date"
          value={filters.to}
          onChange={(e) => set("to", e.target.value)}
          className="bg-transparent outline-none text-xs"
        />
      </div>

      <button
        onClick={onReset}
        className="h-8 px-3 rounded-full border border-border bg-white text-xs flex items-center gap-1.5 hover:border-destructive/40 hover:text-destructive"
      >
        <X className="w-3 h-3" /> Reset
      </button>
    </div>
  );
};
