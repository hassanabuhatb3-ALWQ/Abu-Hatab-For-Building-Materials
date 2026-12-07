import { createContext, useState, useEffect } from "react";

export const ProductsContext = createContext();

function ProductsProvider({ children }) {

  const [products, setProducts] = useState(() => {
    try {
      const savedProducts = localStorage.getItem("products");

      return savedProducts ? JSON.parse(savedProducts) : [];
    } catch {
      return [];
    }
  });


  useEffect(() => {
    try {
      localStorage.setItem("products", JSON.stringify(products));
    } catch (error) {
      console.error("Error saving products:", error);
      alert("Unable to save products in local storage");
    }
  }, [products]);


  function addProduct(newProduct) {
    setProducts((prev) => [...prev, newProduct]);
  }


  function updateProduct(updatedProduct) {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === updatedProduct.id
          ? updatedProduct
          : product
      )
    );
  }


  function deleteProduct(id) {
    setProducts((prev) =>
      prev.filter((product) => product.id !== id)
    );
  }

  return (
    <ProductsContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export default ProductsProvider;