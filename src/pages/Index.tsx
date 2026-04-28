import { useMemo, useState } from "react";
import { DollarSign, CreditCard, FileBarChart2, Printer, FileSpreadsheet, ChevronRight, FileText } from "lucide-react";
import { Sidebar } from "@/components/sales-report/Sidebar";
import { TopBar } from "@/components/sales-report/TopBar";
import { ReportPanel } from "@/components/sales-report/ReportPanel";
import { StatCard } from "@/components/sales-report/StatCard";
import { FilterBar, Filters } from "@/components/sales-report/FilterBar";
import { TransactionsTable } from "@/components/sales-report/TransactionsTable";
import { ReportSelectionModal } from "@/components/sales-report/ReportSelectionModal";
import { PrintOptionModal } from "@/components/sales-report/PrintOptionModal";
import { PreviewModal } from "@/components/sales-report/PreviewModal";
import { TRANSACTIONS, Transaction, REPORT_FIELDS, parseDmy } from "@/components/sales-report/data";
import { toast } from "@/hooks/use-toast";

const defaultFilters: Filters = {
  transaction: "All Transaction",
  payment: "All Payment",
  user: "All Users",
  firm: "All Firms",
  preset: "This Month",
  from: "",
  to: "",
};

const parseAmount = (s: string) => Number(s.replace(/[^\d.-]/g, "")) || 0;

const Index = () => {
  const [panelOpen, setPanelOpen] = useState(true);
  const [activeReport, setActiveReport] = useState("Sales Report");
  const [filters, setFilters] = useState<Filters>(defaultFilters);

  const [reportModal, setReportModal] = useState(false);
  const [printModal, setPrintModal] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  const [reportFields, setReportFields] = useState<string[]>(REPORT_FIELDS.map((f) => f.key));
  const [printOptions, setPrintOptions] = useState<string[]>(["itemDetails", "paymentStatus"]);

  const filteredRows: Transaction[] = useMemo(() => {
    return TRANSACTIONS.filter((t) => {
      if (filters.transaction !== "All Transaction" && t.transaction !== filters.transaction) return false;
      if (filters.payment !== "All Payment" && t.payment !== filters.payment) return false;
      if (filters.user !== "All Users" && t.user !== filters.user) return false;
      if (filters.firm !== "All Firms" && t.firm !== filters.firm) return false;
      if (filters.from) {
        if (parseDmy(t.date) < new Date(filters.from)) return false;
      }
      if (filters.to) {
        if (parseDmy(t.date) > new Date(filters.to)) return false;
      }
      return true;
    });
  }, [filters]);

  const stats = useMemo(() => {
    const total = filteredRows.reduce((s, r) => s + parseAmount(r.amount), 0);
    const received = filteredRows.filter((r) => r.status === "Paid").reduce((s, r) => s + parseAmount(r.amount), 0);
    const balance = total - received;
    return { total, received, balance };
  }, [filteredRows]);

  const fmt = (n: number) => `₹ ${n.toLocaleString("en-IN")}`;

  const handleRowView = (t: Transaction) => {
    toast({ title: `Invoice ${t.invoice}`, description: `${t.party} · ${t.amount}` });
  };
  const handleRowShare = (t: Transaction) => {
    if (navigator.share) navigator.share({ title: t.invoice, text: `${t.party} - ${t.amount}` }).catch(() => {});
    else {
      navigator.clipboard?.writeText(`${t.invoice} - ${t.party} - ${t.amount}`);
      toast({ title: "Copied to clipboard", description: t.invoice });
    }
  };
  const handleRowPrint = (_t: Transaction) => {
    setPrintModal(true);
  };

  return (
    <div className="h-screen flex bg-background overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar />

        <div className="flex flex-1 min-h-0">
          {panelOpen ? (
            <ReportPanel
              activeItem={activeReport}
              onSelect={setActiveReport}
              onCollapse={() => setPanelOpen(false)}
            />
          ) : (
            <button
              onClick={() => setPanelOpen(true)}
              className="w-6 bg-reportpanel border-r border-reportpanel-border flex items-center justify-center hover:bg-black/5"
              aria-label="Open report panel"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          )}

          <main className="flex-1 overflow-y-auto p-6">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-topbar text-white flex items-center justify-center">
                  <FileBarChart2 className="w-5 h-5" />
                </div>
                <h1 className="text-2xl font-bold text-foreground">{activeReport}</h1>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setReportModal(true)}
                  className="h-9 px-4 rounded-full bg-white border border-border text-sm flex items-center gap-2 hover:bg-secondary"
                >
                  <FileText className="w-4 h-4" /> Report
                </button>
                <button
                  onClick={() => setPrintModal(true)}
                  className="h-9 px-4 rounded-full bg-topbar text-white text-sm flex items-center gap-2 hover:opacity-90"
                >
                  <Printer className="w-4 h-4" /> Print
                </button>
                <button className="h-9 px-4 rounded-full bg-white border border-border text-sm flex items-center gap-2 hover:bg-secondary">
                  <FileSpreadsheet className="w-4 h-4" /> Excel
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
              <StatCard variant="green" icon={DollarSign} primary={{ label: "Recieved", value: fmt(stats.received) }} />
              <StatCard variant="yellow" icon={CreditCard} primary={{ label: "Balance", value: fmt(stats.balance) }} />
              <StatCard
                variant="purple"
                icon={DollarSign}
                primary={{ label: "Total Sales", value: fmt(stats.total) }}
                secondary={[
                  { label: "Total Money-In", value: fmt(stats.received) },
                  { label: "Total Money out", value: fmt(stats.balance) },
                ]}
              />
            </div>

            <FilterBar filters={filters} setFilters={setFilters} onReset={() => setFilters(defaultFilters)} />
            <TransactionsTable
              rows={filteredRows}
              onView={handleRowView}
              onShare={handleRowShare}
              onPrint={handleRowPrint}
            />
          </main>
        </div>
      </div>

      <ReportSelectionModal
        open={reportModal}
        onClose={() => setReportModal(false)}
        selected={reportFields}
        setSelected={setReportFields}
        onGenerate={() => setPreviewOpen(true)}
      />
      <PrintOptionModal
        open={printModal}
        onClose={() => setPrintModal(false)}
        selected={printOptions}
        setSelected={setPrintOptions}
        onPrint={() => setPreviewOpen(true)}
      />
      <PreviewModal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        rows={filteredRows}
        fields={reportFields}
        printOptions={printOptions}
        filters={filters}
        title={activeReport}
      />
    </div>
  );
};

export default Index;
