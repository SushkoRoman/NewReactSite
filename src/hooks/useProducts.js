import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL + "/api/products";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);

    axios
      .get(API_URL)
      .then((response) => {
        setProducts(response.data);
        setError(null);
      })
      .catch(() => {
        return axios.get("/products.json").then((res) => {
          setProducts(res.data);
          setError(null);
        });
      })
      .catch((err) => {
        setError(err.message || "Помилка завантаження товарів");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return { products, loading, error };
}

export default useProducts;
