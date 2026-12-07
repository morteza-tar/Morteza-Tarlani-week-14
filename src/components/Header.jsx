
import useContacts from "../hooks/useContacts";

export default function Header() {
  const { contacts } = useContacts();

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-brand">
          <div className="brand-icon">C</div>

          <div>
            <h1>Contact Manager</h1>
            <p>مدیریت مخاطبین</p>
          </div>
        </div>

        <div className="header-count">
          <span>تعداد مخاطبین</span>
          <strong>{contacts.length}</strong>
        </div>
      </div>
    </header>
  );
}
