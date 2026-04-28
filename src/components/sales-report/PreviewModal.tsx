import { Modal } from "./Modal";
import { Printer, Save } from "lucide-react";
import { Transaction, REPORT_FIELDS } from "./data";
import { Filters } from "./FilterBar";

interface Props {
  open: boolean;
  onClose: () => void;
  rows: Transaction[];
  fields: string[];
  printOptions: string[];
  filters: Filters;
  title?: string;
}

const fieldGetter = (t: Transaction, key: string): string => {
  const map: Record<string, string | undefined> = {
    date: t.date,
    invoice: t.invoice,
    party: t.party,
    transaction: t.transaction,
    payment: t.payment,
    amount: t.amount,
    balance: t.balance,
    due: t.due,
    status: t.status,
    user: t.user,
    firm: t.firm,
    phone: t.phone,
  };
  return map[key] ?? "";
};

const parseAmount = (s: string) => Number(s.replace(/[^\d.-]/g, "")) || 0;

export const PreviewModal = ({ open, onClose, rows, fields, printOptions, filters, title = "Sales Report" }: Props) => {
  const activeFields = fields.length ? fields : REPORT_FIELDS.map((f) => f.key);
  const total = rows.reduce((s, r) => s + parseAmount(r.amount), 0);

  const handlePrint = () => {
    const w = window.open("", "_blank", "width=900,height=700");
    if (!w) return;
    const cols = activeFields.map((k) => REPORT_FIELDS.find((f) => f.key === k)?.label ?? k);
    const body = rows
      .map(
        (r) =>
          `<tr>${activeFields
            .map((k) => `<td style="padding:6px 8px;border:1px solid #ddd">${fieldGetter(r, k)}</td>`)
            .join("")}${
            printOptions.includes("description")
              ? `<td style="padding:6px 8px;border:1px solid #ddd">${r.description ?? ""}</td>`
              : ""
          }${
            printOptions.includes("orderNumber")
              ? `<td style="padding:6px 8px;border:1px solid #ddd">${r.orderNo ?? ""}</td>`
              : ""
          }</tr>`
      )
      .join("");
    w.document.write(`<!doctype html><html><head><title>${title}</title>
      <style>body{font-family:Inter,Arial,sans-serif;padding:24px;color:#1a2238}
      h1{margin:0 0 4px}table{border-collapse:collapse;width:100%;font-size:12px;margin-top:16px}
      th{background:#1a2c4a;color:#fff;padding:6px 8px;text-align:left;border:1px solid #1a2c4a}
      .meta{font-size:12px;color:#555;margin-bottom:12px}.total{margin-top:16px;text-align:right;font-weight:600}
      </style></head><body>
      <h1>${title}</h1>
      <div class="meta">Duration: ${filters.from || "—"} to ${filters.to || "—"} · Firm: ${filters.firm} · User: ${filters.user}</div>
      <table><thead><tr>${cols
        .map((c) => `<th>${c}</th>`)
        .join("")}${printOptions.includes("description") ? "<th>Description</th>" : ""}${
      printOptions.includes("orderNumber") ? "<th>Order No</th>" : ""
    }</tr></thead><tbody>${body}</tbody></table>
      <div class="total">Total: ₹ ${total.toLocaleString("en-IN")}</div>
      </body></html>`);
    w.document.close();
    w.focus();
    setTimeout(() => w.print(), 300);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Preview"
      maxWidth="max-w-4xl"
      footer={
        <>
          <button
            onClick={handlePrint}
            className="h-9 px-5 rounded-full border border-border text-sm flex items-center gap-2 hover:bg-secondary"
          >
            <Printer className="w-4 h-4" /> Print
          </button>
          <button
            onClick={handlePrint}
            className="h-9 px-5 rounded-full bg-topbar text-white text-sm flex items-center gap-2 hover:opacity-90"
          >
            <Save className="w-4 h-4" /> Save PDF
          </button>
        </>
      }
    >
      <div className="border border-border rounded-lg p-4 max-h-[60vh] overflow-auto">
        <h2 className="text-lg font-bold text-center">{title}</h2>
        <div className="text-xs text-foreground/70 text-center mt-1">
          Duration: {filters.from || "—"} to {filters.to || "—"} · Firm: {filters.firm} · User: {filters.user}
        </div>
        <table className="w-full text-xs mt-4 border-collapse">
          <thead className="bg-topbar text-white">
            <tr>
              {activeFields.map((k) => (
                <th key={k} className="px-2 py-1.5 text-left border border-topbar">
                  {REPORT_FIELDS.find((f) => f.key === k)?.label ?? k}
                </th>
              ))}
              {printOptions.includes("description") && <th className="px-2 py-1.5 text-left border border-topbar">Description</th>}
              {printOptions.includes("orderNumber") && <th className="px-2 py-1.5 text-left border border-topbar">Order No</th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-border">
                {activeFields.map((k) => (
                  <td key={k} className="px-2 py-1.5 border border-border">
                    {fieldGetter(r, k)}
                  </td>
                ))}
                {printOptions.includes("description") && <td className="px-2 py-1.5 border border-border">{r.description}</td>}
                {printOptions.includes("orderNumber") && <td className="px-2 py-1.5 border border-border">{r.orderNo}</td>}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="text-right text-sm font-semibold mt-3">Total: ₹ {total.toLocaleString("en-IN")}</div>
      </div>
    </Modal>
  );
};
