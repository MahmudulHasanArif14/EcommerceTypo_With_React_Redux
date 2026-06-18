import axios from "axios";

export const getCartItems = async () => {
  try {
    const response = await axios.get("http://localhost:3000/cart");
    console.log("Cart items fetched successfully:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching cart items:", error);
    throw error;
  }
};
