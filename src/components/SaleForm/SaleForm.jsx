import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { sendSaleRequest } from "../../redux/slices/sale/thunks";
import styles from "./SaleForm.module.css";
import saleImage from "../../assets/discount-pets.png";

export default function SaleForm() {
  const dispatch = useDispatch();
  const { status, message, error } = useSelector((state) => state.sale);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(sendSaleRequest(formData));
  };

  return (
    <div className={styles.getSale}>
      <h2>5% off on the first order</h2>
      <div className={styles.SaleForm}>
        <img src={saleImage} alt="discount-pets.png" />
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone number"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Send..." : "Get a discount"}
          </button>

          {status === "success" && <p style={{ color: "green" }}>{message}</p>}
          {status === "error" && <p style={{ color: "red" }}>{error}</p>}
        </form>
      </div>
    </div>
  );
}
