import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { instance } from "../axios/api";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const getDetails = async () => {
      try {
        const res = await instance.get(`/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    getDetails();
  }, [id]);

  if (!product) return <div style={{ padding: 20 }}>Loading...</div>;

  return (
    <div className="modal-bg">
      <div className="modal-content">
        <button
          className="close-btn"
          onClick={() => navigate(-1)}
          style={{
            float: "right",
            border: "none",
            background: "transparent",
            fontSize: 22,
            cursor: "pointer",
          }}
        >
          x
        </button>

        <img src={product.image_url} alt={product.name} />
        <h2>{product.name}</h2>
        <p>{product.long_desc}</p>
        <p>
          <strong>Price: </strong>Rs. {product.price}
        </p>

        <div className="modal-actions">
          <button className="primary" onClick={() => setShowForm((s) => !s)}>
            {showForm ? "Close Enquiry" : "Enquire"}
          </button>
        </div>

        {showForm && <EnquiryBlock productId={product.id} />}
      </div>
    </div>
  );
};

const EnquiryBlock = ({ productId }) => {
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
      await instance.post("/enquiries", { ...form, product_id: productId });
      setSuccess("Enquiry submitted successfully!");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      console.error(err);
      setError("Failed to submit enquiry. Try again.");
    }
  };

  return (
    <div style={{ marginTop: 12 }}>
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

export default ProductDetails;
