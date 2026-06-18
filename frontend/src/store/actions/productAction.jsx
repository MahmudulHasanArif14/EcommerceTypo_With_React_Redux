import axios from "axios";

export const getProducts = async () => {
  try {
    const response = await axios.get("http://localhost:3000/products");
    console.log("Product data fetched successfully:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching product data:", error);
    throw error;
  }
};
