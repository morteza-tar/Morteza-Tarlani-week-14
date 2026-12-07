
export default function ConfirmModal({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="confirm-modal">
        <h2>{title || "تأیید حذف"}</h2>

        <p>
          {message || "آیا از حذف این مخاطب مطمئن هستید؟"}
        </p>

        <div className="modal-actions">
          <button
            className="delete-button"
            onClick={onConfirm}
          >
            بله، حذف کن
          </button>

          <button onClick={onCancel}>
            انصراف
          </button>
        </div>
      </div>
    </div>
  );
}
