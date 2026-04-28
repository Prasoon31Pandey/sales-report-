import { Modal } from "./Modal";
import { REPORT_FIELDS } from "./data";

interface Props {
  open: boolean;
  onClose: () => void;
  selected: string[];
  setSelected: (s: string[]) => void;
  onGenerate: () => void;
}

export const ReportSelectionModal = ({ open, onClose, selected, setSelected, onGenerate }: Props) => {
  const toggle = (k: string) =>
    setSelected(selected.includes(k) ? selected.filter((s) => s !== k) : [...selected, k]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Report Selection"
      maxWidth="max-w-lg"
      footer={
        <button
          onClick={() => {
            onGenerate();
            onClose();
          }}
          className="h-9 px-5 rounded-full bg-topbar text-white text-sm hover:opacity-90"
        >
          Generate Report
        </button>
      }
    >
      <div className="bg-[hsl(210_60%_94%)] rounded-xl p-4 grid grid-cols-2 gap-x-6 gap-y-3">
        {REPORT_FIELDS.map((f) => (
          <label key={f.key} className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={selected.includes(f.key)}
              onChange={() => toggle(f.key)}
              className="w-4 h-4 accent-topbar"
            />
            {f.label}
          </label>
        ))}
      </div>
    </Modal>
  );
};
