
export default function ContactItem({
  contact,
  onEdit,
  onDelete,
  isSelected,
  onSelect,
}) {
  return (
    <div className={`contact-item ${isSelected ? "selected" : ""}`}>
      <div className="contact-info">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onSelect(contact.id)}
        />

        <div className="contact-avatar">
          {contact.name?.charAt(0)}
        </div>

        <div className="contact-details">
          <h3>
            {contact.name} {contact.lastName}
          </h3>

          <p>{contact.job || "بدون عنوان شغلی"}</p>

          <span>{contact.phone}</span>

          <span>{contact.email}</span>
        </div>
      </div>

      <div className="contact-actions">
        <button onClick={() => onEdit(contact)}>
          ویرایش
        </button>

        <button
          className="delete-button"
          onClick={() => onDelete(contact.id)}
        >
          حذف
        </button>
      </div>
    </div>
  );
}
