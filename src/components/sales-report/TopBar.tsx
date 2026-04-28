import { Search, Plus, Sparkles, HelpCircle, Bell } from "lucide-react";

export const TopBar = () => {
  return (
    <header className="bg-topbar text-topbar-foreground h-14 flex items-center px-4 gap-3 shrink-0">
      <div className="flex-1 max-w-2xl relative">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/60" />
        <input
          placeholder="Place Holder"
          className="w-full h-9 pl-9 pr-3 rounded-md bg-white/10 placeholder:text-white/60 text-sm outline-none focus:bg-white/15"
        />
      </div>
      <div className="flex items-center gap-2 ml-auto">
        <button className="h-9 px-3 bg-white/15 hover:bg-white/20 rounded-md text-sm flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> Add Task
        </button>
        <button className="w-9 h-9 hover:bg-white/10 rounded-md flex items-center justify-center">
          <Sparkles className="w-4 h-4" />
        </button>
        <button className="w-9 h-9 hover:bg-white/10 rounded-md flex items-center justify-center">
          <HelpCircle className="w-4 h-4" />
        </button>
        <button className="w-9 h-9 hover:bg-white/10 rounded-md flex items-center justify-center">
          <Bell className="w-4 h-4" />
        </button>
        <div className="w-10 h-6 rounded-full bg-white flex items-center px-0.5">
          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-slate-300 to-slate-500 ml-auto" />
        </div>
      </div>
    </header>
  );
};
