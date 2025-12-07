import { useState } from "react";
import { useParams } from "react-router-dom";
import { instance } from "../axios/api";

const EnquiryFormPage = () => {
  const { id } = useParams();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    if (!form.name || !form.email || !form.message) {
      setError("Name, Email & Message are required");
      return false;
    }
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(form.email)) {
      setError("Invalid Email");
      return false;
    }
    setError("");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      await instance.post("/enquiries", { ...form, product_id: id || null });
      setSuccess("Enquiry submitted successfully!");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      console.error(err);
      setError("Failed to submit enquiry.");
    }
  };

  return (
    <div className="container" style={{ maxWidth: 700 }}>
      <h2>Product Enquiry</h2>
      {error && <div className="message-error">{error}</div>}
      {success && <div className="message-success">{success}</div>}
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          value={form.name}
          placeholder="Name"
          onChange={handleChange}
        />
        <input
          name="email"
          type="email"
          value={form.email}
          placeholder="Email"
          onChange={handleChange}
        />
        <input
          name="phone"
          value={form.phone}
          placeholder="Phone (optional)"
          onChange={handleChange}
        />
        <textarea
          name="message"
          value={form.message}
          placeholder="Message"
          onChange={handleChange}
        />
        <button className="primary" type="submit">
          Submit Enquiry
        </button>
      </form>
    </div>
  );
};

export default EnquiryFormPage;
