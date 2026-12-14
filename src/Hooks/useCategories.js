import { useContext } from "react";
import { CategoriesContext } from "../context/CategoriesContext";

function useCategories() {
  return useContext(CategoriesContext);
}

export default useCategories;