import { Box, Typography } from "@mui/material";

import AdminSidebar from "../components/AdminSidebar";
import AdminTopbar from "../components/AdminTopbar";
import StatisticsCard from "../components/StatisticsCard";

import useAuth from "../Hooks/useAuth";
import useProducts from "../Hooks/useProducts";
import useUsers from "../Hooks/useUsers";

import InventoryIcon from "@mui/icons-material/Inventory";
import CategoryIcon from "@mui/icons-material/Category";
import PeopleIcon from "@mui/icons-material/People";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import ProductsTable from "../components/ProductsTable";
function Dashboard() {
  const { user } = useAuth();
  const { products } = useProducts();
  const { users } = useUsers();

  const customers = users.filter((user) => user.role === "user");

  const categories = [
    ...new Set(products.map((product) => product.category).filter(Boolean)),
  ];

  const lowStock = products.filter((product) => product.stock <= 5);

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#F2F4F8",
      }}
    >
      <AdminSidebar />

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <AdminTopbar />

        <Box sx={{ p: 4 }}>
          <Typography
            variant="h4"
            sx={{
              color: "#081D49",
              fontWeight: "bold",
            }}
          >
            Welcome, {user?.name}
          </Typography>

          <Typography sx={{ color: "gray", mt: 1 }}>
            Manage your store from one place.
          </Typography>

          <Box
            sx={{
              mt: 4,
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                lg: "repeat(4, 1fr)",
              },
              gap: 3,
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

            <StatisticsCard
              title="Customers"
              value={customers.length}
              icon={<PeopleIcon />}
              color="#15803D"
            />

            <StatisticsCard
              title="Low Stock"
              value={lowStock.length}
              icon={<WarningAmberIcon />}
              color="#DC2626"
            />
          </Box>
            <ProductsTable />
        </Box>
      </Box>
    </Box>
  );
}

export default Dashboard;
