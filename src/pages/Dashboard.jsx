import { Box, Typography, Drawer, IconButton } from "@mui/material";
import { useState } from "react";
import { useLocation } from "react-router-dom";

import AdminSidebar from "../components/AdminSidebar";
import AdminTopbar from "../components/AdminTopbar";
import StatisticsCard from "../components/StatisticsCard";
import ProductsTable from "../components/ProductsTable";
import UsersTable from "../components/UsersTable";
import CategoriesTable from "../components/CategoriesTable";
import OrdersTable from "../components/OrdersTable";
import OffersTable from "../components/OffersTable";
import InventoryTable from "../components/InventoryTable";

import useAuth from "../Hooks/useAuth";
import useProducts from "../Hooks/useProducts";
import useUsers from "../Hooks/useUsers";
import useCategories from "../Hooks/useCategories";

import InventoryIcon from "@mui/icons-material/Inventory";
import CategoryIcon from "@mui/icons-material/Category";
import PeopleIcon from "@mui/icons-material/People";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import MenuIcon from "@mui/icons-material/Menu";

function Dashboard() {
  const { user } = useAuth();
  const { products } = useProducts();
  const { users } = useUsers();
  const { categories } = useCategories();

  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isAdmin = user?.role === "admin";

  const customers = users.filter(
    (user) => user.role === "user"
  );

  const lowStock = products.filter(
    (product) => product.stock <= 5
  );

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#F2F4F8",
      }}
    >
      <Box
        sx={{
          display: { xs: "none", md: "block" },
          flexShrink: 0,
        }}
      >
        <AdminSidebar />
      </Box>

      <Drawer
        anchor="left"
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            backgroundColor: "#081D49",
          },
        }}
      >
        <AdminSidebar
          handleClose={() => setSidebarOpen(false)}
        />
      </Drawer>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box
          sx={{
            display: { xs: "flex", md: "none" },
            alignItems: "center",
            gap: 2,
            backgroundColor: "#081D49",
            color: "white",
            px: 2,
            py: 1,
          }}
        >
          <IconButton
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
            sx={{ color: "#F4BD24" }}
          >
            <MenuIcon />
          </IconButton>

          <Typography sx={{ fontWeight: "bold" }}>
            ABU HATAB
          </Typography>
        </Box>

        <AdminTopbar />

        <Box sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
          <Typography
            variant="h4"
            sx={{
              color: "#081D49",
              fontWeight: "bold",
              fontSize: { xs: 24, md: 34 },
            }}
          >
            Welcome, {user?.name}
          </Typography>

          <Typography sx={{ color: "gray", mt: 1 }}>
            Manage your store from one place.
          </Typography>

          <Box
            sx={{
              mt: { xs: 2, md: 4 },
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(2, minmax(0, 1fr))",
                sm: "repeat(2, minmax(0, 1fr))",
                lg: isAdmin
                  ? "repeat(4, minmax(0, 1fr))"
                  : "repeat(3, minmax(0, 1fr))",
              },
              gap: { xs: 1.5, md: 3 },
            }}
          >
            <StatisticsCard
              title="Total Products"
              value={products.length}
              icon={<InventoryIcon />}
              color="#081D49"
            />

            <StatisticsCard
              title="Categories"
              value={categories.length}
              icon={<CategoryIcon />}
              color="#B68B00"
            />

            {isAdmin && (
              <StatisticsCard
                title="Customers"
                value={customers.length}
                icon={<PeopleIcon />}
                color="#15803D"
              />
            )}

            <StatisticsCard
              title="Low Stock"
              value={lowStock.length}
              icon={<WarningAmberIcon />}
              color="#DC2626"
            />
          </Box>

          <Box sx={{ width: "100%", overflowX: "auto" }}>
            {location.pathname === "/dashboard" && (
              <ProductsTable />
            )}

            {location.pathname === "/dashboard/products" && (
              <ProductsTable />
            )}

            {location.pathname === "/dashboard/categories" && (
              <CategoriesTable />
            )}

            {location.pathname === "/dashboard/inventory" && (
              <InventoryTable />
            )}

            {location.pathname === "/dashboard/orders" && (
              <OrdersTable />
            )}

            {location.pathname === "/dashboard/offers" && (
              <OffersTable />
            )}

            {isAdmin &&
              location.pathname === "/dashboard/users" && (
                <UsersTable />
              )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default Dashboard;