import { Box, Typography, Button, Divider } from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import InventoryIcon from "@mui/icons-material/Inventory";
import CategoryIcon from "@mui/icons-material/Category";
import WarehouseIcon from "@mui/icons-material/Warehouse";
import PeopleIcon from "@mui/icons-material/People";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import LogoutIcon from "@mui/icons-material/Logout";
import LanguageIcon from "@mui/icons-material/Language";

import useAuth from "../Hooks/useAuth";
import { useNavigate, useLocation } from "react-router-dom";

function AdminSidebar({ handleClose }) {
  const { user, logout } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      name: "Dashboard",
      icon: <DashboardIcon />,
      path: "/dashboard",
    },
    {
      name: "Products",
      icon: <InventoryIcon />,
      path: "/dashboard/products",
    },
    {
      name: "Categories",
      icon: <CategoryIcon />,
      path: "/dashboard/categories",
    },
    {
      name: "Inventory",
      icon: <WarehouseIcon />,
      path: "/dashboard/inventory",
    },
    {
      name: "Users",
      icon: <PeopleIcon />,
      path: "/dashboard/users",
    },
    {
      name: "Orders",
      icon: <ShoppingCartIcon />,
      path: "/dashboard/orders",
    },
    {
      name: "Offers",
      icon: <LocalOfferIcon />,
      path: "/dashboard/offers",
    },
  ];

  const filteredMenuItems = menuItems.filter(
    (item) =>
      user?.role === "admin" ||
      item.path !== "/dashboard/users"
  );

  function handleLogout() {
    logout();
    navigate("/login");
  }

  function handleNavigation(path) {
    navigate(path);

    if (handleClose) {
      handleClose();
    }
  }

  return (
    <Box
      sx={{
        width: "250px",
        minHeight: "100vh",
        backgroundColor: "#081D49",
        color: "white",
        p: 2,
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
      }}
    >
      <Box sx={{ textAlign: "center", py: 2 }}>
        <Typography
          variant="h5"
          sx={{
            color: "#F4BD24",
            fontWeight: "bold",
          }}
        >
          ABU HATAB
        </Typography>

        <Typography variant="body2">
          Building Materials
        </Typography>
      </Box>

      <Divider sx={{ borderColor: "#ffffff30", my: 2 }} />

      <Typography
        variant="caption"
        sx={{ color: "#9CAECF", mb: 2 }}
      >
        {user?.role === "admin"
          ? "ADMIN MANAGEMENT"
          : "EMPLOYEE MANAGEMENT"}
      </Typography>

      {filteredMenuItems.map((item) => (
        <Button
          key={item.name}
          startIcon={item.icon}
          onClick={() => handleNavigation(item.path)}
          sx={{
            justifyContent: "flex-start",
            color:
              location.pathname === item.path
                ? "#081D49"
                : "white",
            backgroundColor:
              location.pathname === item.path
                ? "#F4BD24"
                : "transparent",
            textTransform: "none",
            mb: 1,
            p: 1.5,
            borderRadius: 2,
            "&:hover": {
              backgroundColor: "#F4BD24",
              color: "#081D49",
            },
          }}
        >
          {item.name}
        </Button>
      ))}

      <Box sx={{ flexGrow: 1 }} />

      <Divider sx={{ borderColor: "#ffffff30", my: 2 }} />

      <Button
        startIcon={<LanguageIcon />}
        onClick={() => handleNavigation("/")}
        sx={{
          backgroundColor: "#F4BD24",
          color: "#081D49",
          fontWeight: "bold",
          justifyContent: "flex-start",
          textTransform: "none",
          borderRadius: 2,
          p: 1.5,
          mb: 2,
          "&:hover": {
            backgroundColor: "#DDAA15",
          },
        }}
      >
        Back to Website
      </Button>

      <Button
        startIcon={<LogoutIcon />}
        onClick={handleLogout}
        sx={{
          color: "#FCA5A5",
          justifyContent: "flex-start",
          textTransform: "none",
        }}
      >
        Logout
      </Button>
    </Box>
  );
}

export default AdminSidebar;