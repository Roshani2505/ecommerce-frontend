import API from "./api";

// 🟢 ADD TO CART
export const addToCart = (productId, quantity = 1) =>
  API.post("/cart/add", { productId, quantity });

// 🟢 GET CART
export const getCart = () =>
  API.get("/cart");

// 🟢 REMOVE ITEM
export const removeFromCart = (productId) =>
  API.delete(`/cart/remove/${productId}`);

// 🟢 UPDATE QUANTITY
export const updateCart = (productId, quantity) =>
  API.put("/cart/update", { productId, quantity });