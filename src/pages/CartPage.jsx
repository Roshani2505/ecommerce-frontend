import React, { useEffect, useState } from "react";
import API from "../services/api";
import { motion } from 'framer-motion';

export default function CartPage() {

  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);

  // =========================
  // GET CART
  // =========================
  const fetchCart = async () => {
    try {
      const res = await API.get("/cart");

      setItems(res.data);

      let t = 0;
      res.data.forEach(i => {
        t += i.price * i.quantity;
      });

      setTotal(t);

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // =========================
  // REMOVE
  // =========================
  const removeItem = async (id) => {
    await API.delete(`/cart/remove/${id}`);
    fetchCart();
  };

  // =========================
  // UPDATE
  // =========================
  const updateQty = async (id, qty) => {
    if (qty < 1) return;

    await API.put("/cart/update", {
      productId: id,
      quantity: qty
    });

    fetchCart();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Cart</h1>

      {items.length === 0 && <p>Cart empty</p>}

      {items.map(item => (
        <div key={item.product_id} style={{ marginBottom: "20px" }}>
          <h3>{item.name}</h3>
          <p>Price: ₹{item.price}</p>
          <p>Qty: {item.quantity}</p>

          <button onClick={() => updateQty(item.product_id, item.quantity - 1)}>
            -
          </button>

          <button onClick={() => updateQty(item.product_id, item.quantity + 1)}>
            +
          </button>

          <button onClick={() => removeItem(item.product_id)}>
            Remove
          </button>
        </div>
      ))}

      <h2>Total: ₹{total}</h2>
    </div>
  );
}