import { useMemo, useRef, useState } from "react";

import Header from "./components/Header";
import Search from "./components/Search";
import ContactList from "./components/ContactList";
import ContactForm from "./components/ContactForm";
import ConfirmModal from "./components/ConfirmModal";

import useContacts from "./hooks/useContacts";

import "./App.css";

export default function App() {
  const {
    contacts,
    loading,
    error,
    searchText,
    addContact,
    updateContact,
    deleteContact,
    deleteMultipleContacts,
  } = useContacts();

  const [editingContact, setEditingContact] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [confirmData, setConfirmData] = useState(null);
  const [message, setMessage] = useState("");

  const timerRef = useRef(null);

  // نمایش پیام موفقیت یا خطا
  function showMessage(text) {
    setMessage(text);

    clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      setMessage("");
    }, 3000);
  }

  // فیلتر کردن مخاطبین
  const filteredContacts = useMemo(() => {
    const search = searchText.trim().toLowerCase();

    if (!search) return contacts;

    return contacts.filter((contact) => {
      const fullName = `${contact.name} ${contact.lastName}`;

      return (
        fullName.toLowerCase().includes(search) ||
        contact.phone?.includes(search) ||
        contact.email?.toLowerCase().includes(search) ||
        contact.job?.toLowerCase().includes(search)
      );
    });
  }, [contacts, searchText]);

  // افزودن یا ویرایش مخاطب
  async function handleFormSubmit(formData) {
    try {
      if (editingContact) {
        await updateContact({
          ...formData,
          id: editingContact.id,
        });

        setEditingContact(null);
        showMessage("اطلاعات مخاطب با موفقیت ویرایش شد");
      } else {
        await addContact(formData);

        showMessage("مخاطب جدید با موفقیت اضافه شد");
      }
    } catch (error) {
      showMessage(error.message || "عملیات ناموفق بود");
      throw error;
    }
  }

  // انتخاب یا لغو انتخاب یک مخاطب
  function handleSelect(id) {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  }

  // انتخاب یا لغو انتخاب همه مخاطبین فیلترشده
  function handleSelectAll() {
    const visibleIds = filteredContacts.map((contact) => contact.id);

    const allSelected = visibleIds.every((id) => selectedIds.includes(id));

    if (allSelected) {
      setSelectedIds((previous) =>
        previous.filter((id) => !visibleIds.includes(id)),
      );
    } else {
      setSelectedIds((previous) => [...new Set([...previous, ...visibleIds])]);
    }
  }

  // باز کردن پنجره تأیید حذف
  function askDelete(id) {
    setConfirmData({
      title: "حذف مخاطب",
      message: "آیا از حذف این مخاطب مطمئن هستید؟",
      action: async () => {
        await deleteContact(id);
        setSelectedIds((previous) => previous.filter((item) => item !== id));
        showMessage("مخاطب حذف شد");
      },
    });
  }

  // حذف گروهی مخاطبین انتخاب‌شده
  function askDeleteMultiple() {
    if (selectedIds.length === 0) return;

    setConfirmData({
      title: "حذف گروهی مخاطبین",
      message: `آیا از حذف ${selectedIds.length} مخاطب انتخاب‌شده مطمئن هستید؟`,
      action: async () => {
        await deleteMultipleContacts(selectedIds);
        setSelectedIds([]);
        showMessage("مخاطبین انتخاب‌شده حذف شدند");
      },
    });
  }

  // اجرای عملیات تأییدشده
  async function handleConfirm() {
    try {
      await confirmData.action();
      setConfirmData(null);
    } catch (error) {
      showMessage(error.message || "حذف انجام نشد");
      setConfirmData(null);
    }
  }

  // ورود به حالت ویرایش
  function handleEdit(contact) {
    setEditingContact(contact);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <div className="app">
      <Header />

      <main className="main-container">
        <ContactForm
          onSubmit={handleFormSubmit}
          editingContact={editingContact}
          onCancel={() => setEditingContact(null)}
        />

        <section className="contacts-section">
          <div className="section-heading">
            <div>
              <h2>مخاطبین</h2>
              <p>مدیریت و جستجوی مخاطبین شما</p>
            </div>

            {selectedIds.length > 0 && (
              <button className="delete-button" onClick={askDeleteMultiple}>
                حذف انتخاب‌شده‌ها ({selectedIds.length})
              </button>
            )}
          </div>

          <Search />

          {loading ? (
            <p className="status-message">در حال دریافت مخاطبین...</p>
          ) : error ? (
            <p className="status-message error-message">{error}</p>
          ) : (
            <ContactList
              contacts={filteredContacts}
              selectedIds={selectedIds}
              onSelect={handleSelect}
              onSelectAll={handleSelectAll}
              onEdit={handleEdit}
              onDelete={askDelete}
            />
          )}
        </section>
      </main>

      {message && <div className="toast">{message}</div>}

      <ConfirmModal
        isOpen={Boolean(confirmData)}
        title={confirmData?.title}
        message={confirmData?.message}
        onConfirm={handleConfirm}
        onCancel={() => setConfirmData(null)}
      />
    </div>
  );
}
