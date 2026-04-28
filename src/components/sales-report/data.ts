export interface Transaction {
  id: string;
  date: string; // dd/mm/yyyy
  invoice: string;
  party: string;
  transaction: "Sale" | "Purchase" | "Payment-In" | "Payment-Out";
  payment: "Cash" | "Credit";
  amount: string;
  balance: string;
  due: string;
  status: "Paid" | "Unpaid";
  user: string;
  firm: string;
  phone?: string;
  description?: string;
  orderNo?: string;
}

export const TRANSACTIONS: Transaction[] = [
  { id: "1", date: "02/06/2025", invoice: "INV-001", party: "Receivable Open", transaction: "Sale", payment: "Cash", amount: "₹ 20,000", balance: "₹ 20,000", due: "10/06/2025", status: "Paid", user: "Admin", firm: "My Firm", phone: "9876543210", description: "Wholesale order", orderNo: "ORD-101" },
  { id: "2", date: "05/06/2025", invoice: "INV-002", party: "Acme Traders", transaction: "Sale", payment: "Credit", amount: "₹ 12,500", balance: "₹ 12,500", due: "20/06/2025", status: "Unpaid", user: "Admin", firm: "My Firm", phone: "9000000001", description: "Bulk supply", orderNo: "ORD-102" },
  { id: "3", date: "10/06/2025", invoice: "INV-003", party: "Bright Mart", transaction: "Sale", payment: "Cash", amount: "₹ 8,750", balance: "₹ 0", due: "10/06/2025", status: "Paid", user: "Sales1", firm: "Branch A", phone: "9000000002", description: "Retail", orderNo: "ORD-103" },
  { id: "4", date: "12/06/2025", invoice: "INV-004", party: "City Stores", transaction: "Purchase", payment: "Credit", amount: "₹ 35,000", balance: "₹ 35,000", due: "30/06/2025", status: "Unpaid", user: "Admin", firm: "Branch B", phone: "9000000003", description: "Stock refill", orderNo: "ORD-104" },
  { id: "5", date: "18/06/2025", invoice: "INV-005", party: "Delta Goods", transaction: "Payment-In", payment: "Cash", amount: "₹ 5,000", balance: "₹ 0", due: "18/06/2025", status: "Paid", user: "Sales2", firm: "My Firm", phone: "9000000004", description: "Advance", orderNo: "ORD-105" },
  { id: "6", date: "22/06/2025", invoice: "INV-006", party: "Echo Retail", transaction: "Sale", payment: "Credit", amount: "₹ 17,800", balance: "₹ 17,800", due: "05/07/2025", status: "Unpaid", user: "Admin", firm: "Branch A", phone: "9000000005", description: "Festival order", orderNo: "ORD-106" },
];

export const TRANSACTION_TYPES = ["All Transaction", "Sale", "Purchase", "Payment-In", "Payment-Out"];
export const PAYMENT_TYPES = ["All Payment", "Cash", "Credit"];
export const USERS = ["All Users", "Admin", "Sales1", "Sales2"];
export const FIRMS = ["All Firms", "My Firm", "Branch A", "Branch B"];
export const DATE_PRESETS = ["This Month", "Last Month", "This Quarter", "This Year", "Custom"];

export const REPORT_FIELDS = [
  { key: "date", label: "Date" },
  { key: "invoice", label: "Invoice No" },
  { key: "party", label: "Party Name" },
  { key: "transaction", label: "Transaction" },
  { key: "payment", label: "Payment Type" },
  { key: "amount", label: "Amount" },
  { key: "balance", label: "Balance" },
  { key: "due", label: "Due Date" },
  { key: "status", label: "Status" },
  { key: "user", label: "User" },
  { key: "firm", label: "Firm" },
  { key: "phone", label: "Party's Phone No" },
] as const;

export const PRINT_OPTIONS = [
  { key: "itemDetails", label: "Print Item Details" },
  { key: "description", label: "Print Description" },
  { key: "paymentStatus", label: "Print Payment Status" },
  { key: "orderNumber", label: "Print Order Number" },
  { key: "phone", label: "Print Party's Phone No" },
] as const;

// helpers
export const parseDmy = (s: string): Date => {
  const [d, m, y] = s.split("/").map(Number);
  return new Date(y, m - 1, d);
};
