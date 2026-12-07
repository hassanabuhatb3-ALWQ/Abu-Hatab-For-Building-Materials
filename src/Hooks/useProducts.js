import { useContext } from "react";
import { ProductsContext } from "../context/ProductsContext";

function useProducts() {
  return useContext(ProductsContext);
}

export default useProducts;