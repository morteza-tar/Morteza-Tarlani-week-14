
import { useEffect, useState } from "react";

const initialForm = {
  name: "",
  lastName: "",
  job: "",
  phone: "",
  email: "",
};

export default function ContactForm({
  onSubmit,
  editingContact,
  onCancel,
}) {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingContact) {
      setFormData({
        name: editingContact.name || "",
        lastName: editingContact.lastName || "",
        job: editingContact.job || "",
        phone: editingContact.phone || "",
        email: editingContact.email || "",
      });
    } else {
      setFormData(initialForm);
    }

    setErrors({});
  }, [editingContact]);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function validate() {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "نام الزامی است";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "نام خانوادگی الزامی است";
    }

    if (!/^09\d{9}$/.test(formData.phone)) {
      newErrors.phone = "شماره باید ۱۱ رقم و با 09 شروع شود";
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "ایمیل معتبر وارد کنید";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!validate()) return;

    await onSubmit(formData);

    setFormData(initialForm);
    setErrors({});
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <h2>
        {editingContact ? "ویرایش مخاطب" : "افزودن مخاطب جدید"}
      </h2>

      <div className="form-grid">
        <div className="form-group">
          <label>نام</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="نام"
          />
          {errors.name && <small>{errors.name}</small>}
        </div>

        <div className="form-group">
          <label>نام خانوادگی</label>
          <input
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="نام خانوادگی"
          />
          {errors.lastName && <small>{errors.lastName}</small>}
        </div>

        <div className="form-group">
          <label>عنوان شغلی</label>
          <input
            name="job"
            value={formData.job}
            onChange={handleChange}
            placeholder="مثلاً برنامه‌نویس"
          />
        </div>

        <div className="form-group">
          <label>شماره تماس</label>
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="09123456789"
            maxLength={11}
          />
          {errors.phone && <small>{errors.phone}</small>}
        </div>

        <div className="form-group full-width">
          <label>ایمیل</label>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="example@email.com"
          />
          {errors.email && <small>{errors.email}</small>}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit">
          {editingContact ? "ذخیره تغییرات" : "افزودن مخاطب"}
        </button>

        {editingContact && (
          <button type="button" onClick={onCancel}>
            انصراف
          </button>
        )}
      </div>
    </form>
  );
}
