
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import AdditionNavbar from "./AdditionNavbar";
import Home from "./pages/Home";
import Footer from "./Footer";
import Login from "./pages/Login";
import Register from "./pages/Register";

import AuthProvider from "./context/AuthContext";
import UsersProvider from "./context/UsersContext";

function App() {
  return (
    <BrowserRouter>
      <UsersProvider>
        <AuthProvider>

          <Navbar />
          <AdditionNavbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>

          <Footer />

        </AuthProvider>
      </UsersProvider>
    </BrowserRouter>
  );
}

export default App;
