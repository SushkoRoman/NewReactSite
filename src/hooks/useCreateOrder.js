import { useState } from "react";
import axios from "axios";

const ORDERS_URL = import.meta.env.VITE_API_URL + "/api/orders";

export function useCreateOrder() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const createOrder = async (orderData) => {
    setIsSubmitting(true);
    setError(null);

    const token = localStorage.getItem("superFurnToken");
    const headers = token ? { Authorization: `Bearer ${token}` } : {};

    try {
      const response = await axios.post(ORDERS_URL, orderData, { headers });
      return response.data;
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Помилка при оформленні замовлення",
      );
      await new Promise((res) => setTimeout(res, 400));
      return orderData;
    } finally {
      setIsSubmitting(false);
    }
  };

  return { createOrder, isSubmitting, error };
}

export default useCreateOrder;
