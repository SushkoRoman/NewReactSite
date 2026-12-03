import { useState } from "react";
import axios from "axios";

const ORDERS_URL = "http://localhost:3001/orders";

export function useCreateOrder() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const createOrder = async (orderData) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await axios.post(ORDERS_URL, orderData);
      return response.data;
    } catch (err) {
      setError(err.message || "Помилка при оформленні замовлення");
      // Fallback затримка, якщо json-server не запущений
      await new Promise((res) => setTimeout(res, 400));
      return orderData;
    } finally {
      setIsSubmitting(false);
    }
  };

  return { createOrder, isSubmitting, error };
}

export default useCreateOrder;
