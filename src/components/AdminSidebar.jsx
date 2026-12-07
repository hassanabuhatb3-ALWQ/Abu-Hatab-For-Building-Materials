import { Box, Typography, Button, Divider } from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import InventoryIcon from "@mui/icons-material/Inventory";
import CategoryIcon from "@mui/icons-material/Category";
import WarehouseIcon from "@mui/icons-material/Warehouse";
import PeopleIcon from "@mui/icons-material/People";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import LogoutIcon from "@mui/icons-material/Logout";

import useAuth from "../Hooks/useAuth";
import { useNavigate } from "react-router-dom";

function AdminSidebar() {

  const { logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", icon: <DashboardIcon /> },
    { name: "Products", icon: <InventoryIcon /> },
    { name: "Categories", icon: <CategoryIcon /> },
    { name: "Inventory", icon: <WarehouseIcon /> },
    { name: "Customers", icon: <PeopleIcon /> },
    { name: "Orders", icon: <ShoppingCartIcon /> },
  ];

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <Box
      sx={{
        width: "250px",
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
          sx={{ color: "#F4BD24", fontWeight: "bold" }}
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
        MANAGEMENT
      </Typography>

      {menuItems.map((item) => (
        <Button
          key={item.name}
          startIcon={item.icon}
          sx={{
            justifyContent: "flex-start",
            color: item.name === "Dashboard"
              ? "#081D49"
              : "white",
            backgroundColor: item.name === "Dashboard"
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