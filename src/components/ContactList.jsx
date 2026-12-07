
import ContactItem from "./ContactItem";

export default function ContactList({
  contacts,
  selectedIds,
  onSelect,
  onSelectAll,
  onEdit,
  onDelete,
}) {
  const allSelected =
    contacts.length > 0 &&
    contacts.every((contact) =>
      selectedIds.includes(contact.id)
    );

  if (contacts.length === 0) {
    return (
      <div className="empty-state">
        <h3>مخاطبی پیدا نشد</h3>
        <p>هنوز مخاطبی اضافه نکردی یا نتیجه‌ای برای جستجو وجود نداره.</p>
      </div>
    );
  }

  return (
    <section className="contact-list">
      <div className="list-header">
        <label>
          <input
            type="checkbox"
            checked={allSelected}
            onChange={onSelectAll}
          />
          انتخاب همه
        </label>

        <span>{contacts.length} مخاطب</span>
      </div>

      <div className="contacts">
        {contacts.map((contact) => (
          <ContactItem
            key={contact.id}
            contact={contact}
            isSelected={selectedIds.includes(contact.id)}
            onSelect={onSelect}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </section>
  );
}
