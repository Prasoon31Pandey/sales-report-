import { Modal } from "./Modal";
import { PRINT_OPTIONS } from "./data";

interface Props {
  open: boolean;
  onClose: () => void;
  selected: string[];
  setSelected: (s: string[]) => void;
  onPrint: () => void;
}

export const PrintOptionModal = ({ open, onClose, selected, setSelected, onPrint }: Props) => {
  const toggle = (k: string) =>
    setSelected(selected.includes(k) ? selected.filter((s) => s !== k) : [...selected, k]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Print Option"
      footer={
        <>
          <button
            onClick={onClose}
            className="h-9 px-5 rounded-full border border-border text-sm hover:bg-secondary"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onPrint();
              onClose();
            }}
            className="h-9 px-5 rounded-full bg-topbar text-white text-sm hover:opacity-90"
          >
            Get Print
          </button>
        </>
      }
    >
      <div className="bg-[hsl(210_60%_94%)] rounded-xl p-4 space-y-3">
        {PRINT_OPTIONS.map((o) => (
          <label key={o.key} className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={selected.includes(o.key)}
              onChange={() => toggle(o.key)}
              className="w-4 h-4 accent-topbar"
            />
            {o.label}
          </label>
        ))}
      </div>
    </Modal>
  );
};
