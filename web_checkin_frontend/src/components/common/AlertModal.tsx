import Button from "./Button";
import Modal from "./Modal";

type AlertModalProps = {
  open: boolean;
  title: string;
  message: string;
  type?: "success" | "error" | "info";
  onClose: () => void;
};

export default function AlertModal({
  open,
  title,
  message,
  type = "info",
  onClose,
}: AlertModalProps) {
  if (!open) return null;

  const titleColor =
    type === "success"
      ? "text-green-700"
      : type === "error"
      ? "text-red-700"
      : "text-scanx-dark";

  return (
    <Modal title={title} onClose={onClose}>
      <div className="space-y-5">
        <p className={`text-sm font-medium ${titleColor}`}>{message}</p>

        <div className="flex justify-end">
          <Button onClick={onClose}>OK</Button>
        </div>
      </div>
    </Modal>
  );
}