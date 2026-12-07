import api from "./api";

export const addToCart = async (product_id, quantity = 1) => {
  const response = await api.post("/cart", {
    product_id,
    quantity,
  });

  return response.data;
};

export const getCart = async () => {
  const response = await api.get("/cart");
  return response.data;
};

export const updateCart = async (id, quantity) => {
  const response = await api.put(`/cart/${id}`, {
    quantity,
  });

  return response.data;
};

export const deleteCartItem = async (id) => {
  const response = await api.delete(`/cart/${id}`);
  return response.data;
};