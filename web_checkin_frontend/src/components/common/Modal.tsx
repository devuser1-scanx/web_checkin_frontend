type ModalProps = {
  title: string;
  children: React.ReactNode;
  onClose?: () => void;
};

export default function Modal({ title, children, onClose }: ModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-scanx-dark">{title}</h2>

          {onClose && (
            <button
              onClick={onClose}
              className="text-xl font-semibold text-scanx-muted hover:text-scanx-dark"
            >
              ×
            </button>
          )}
        </div>

        {children}
      </div>
    </div>
  );
}