import { createContext, useState, useEffect } from "react";
import { categories as initialCategories } from "../data/categories";

export const CategoriesContext = createContext();

function CategoriesProvider({ children }) {

  const [categories, setCategories] = useState(() => {
    try {
      const savedCategories = localStorage.getItem("categories");

      return savedCategories
        ? JSON.parse(savedCategories)
        : initialCategories;
    } catch {
      return initialCategories;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        "categories",
        JSON.stringify(categories)
      );
    } catch (error) {
      console.error("Error saving categories:", error);
      alert("Unable to save categories");
    }
  }, [categories]);

  function addCategory(newCategory) {
    setCategories((prev) => [...prev, newCategory]);
  }

  function updateCategory(oldName, updatedCategory) {
    setCategories((prev) =>
      prev.map((category) =>
        category.name === oldName
          ? updatedCategory
          : category
      )
    );
  }

  function deleteCategory(name) {
    setCategories((prev) =>
      prev.filter((category) => category.name !== name)
    );
  }

  return (
    <CategoriesContext.Provider
      value={{
        categories,
        addCategory,
        updateCategory,
        deleteCategory,
      }}
    >
      {children}
    </CategoriesContext.Provider>
  );
}

export default CategoriesProvider;