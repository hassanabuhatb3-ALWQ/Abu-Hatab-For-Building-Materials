import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./Navbar";
import AdditionNavbar from "./AdditionNavbar";
import Home from "./pages/Home";
import Footer from "./Footer";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

import AuthProvider from "./context/AuthContext";
import UsersProvider from "./context/UsersContext";
import ProductsProvider from "./context/ProductsContext";
import CategoriesProvider from "./context/CategoriesContext";
import OffersProvider from "./context/OffersContext";
import CartProvider from "./context/CartContext";

import ProtectedRoute from "./ProtectedRoute";

import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Offers from "./pages/Offers";
import ScrollToTop from "./components/ScrollToTop";

function AppContent() {
  const location = useLocation();

  const isDashboard =
    location.pathname === "/dashboard" ||
    location.pathname.startsWith("/dashboard/");

  return (
    <>
      {!isDashboard && <Navbar />}

      {!isDashboard && <AdditionNavbar />}

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/products" element={<Products />} />

        <Route path="/products/:id" element={<ProductDetails />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/offers" element={<Offers />} />

        <Route
          path="/dashboard/*"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>

      {!isDashboard && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <UsersProvider>
        <AuthProvider>
          <ProductsProvider>
            <CategoriesProvider>
              <OffersProvider>
                <CartProvider>
                  <AppContent />
                </CartProvider>
              </OffersProvider>
            </CategoriesProvider>
          </ProductsProvider>
        </AuthProvider>
      </UsersProvider>
    </BrowserRouter>
  );
}

export default App;