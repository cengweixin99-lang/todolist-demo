import { ConfirmModalProps } from "../types";

export default function ConfirmModal({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>{title}</h3>
        <p>{message}</p>
        <div className="modal-actions">
          <button className="modal-cancel" onClick={onCancel}>
            取消
          </button>
          <button className="modal-confirm" onClick={onConfirm}>
            确认
          </button>
        </div>
      </div>
    </div>
  );
}
