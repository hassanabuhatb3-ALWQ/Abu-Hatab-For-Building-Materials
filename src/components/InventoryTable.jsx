import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  TextField,
  MenuItem,
  Button,
  Chip,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import useProducts from "../Hooks/useProducts";
import UpdateStock from "./UpdateStock";

function InventoryTable() {
  const { products } = useProducts();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const totalStock = products.reduce(
    (total, product) => total + Number(product.stock),
    0
  );

  const lowStock = products.filter(
    (product) => product.stock > 0 && product.stock <= 5
  );

  const outOfStock = products.filter(
    (product) => Number(product.stock) === 0
  );

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const stock = Number(product.stock);

    const matchesFilter =
      filter === "all" ||
      (filter === "available" && stock > 5) ||
      (filter === "low" && stock > 0 && stock <= 5) ||
      (filter === "out" && stock === 0);

    return matchesSearch && matchesFilter;
  });

  function handleUpdate(product) {
    setSelectedProduct(product);
    setOpen(true);
  }

  function getStatus(stock) {
    if (Number(stock) === 0) return "Out of Stock";
    if (Number(stock) <= 5) return "Low Stock";
    return "In Stock";
  }

  function getStatusColor(stock) {
    if (Number(stock) === 0) return "error";
    if (Number(stock) <= 5) return "warning";
    return "success";
  }

  return (
    <Paper
      elevation={0}
      sx={{
        mt: 4,
        p: { xs: 2, md: 3 },
        borderRadius: 3,
        border: "1px solid #E2E8F0",
      }}
    >
      <Typography
        variant="h5"
        sx={{
          color: "#081D49",
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Inventory Management
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(3, 1fr)",
          },
          gap: 2,
          mb: 3,
        }}
      >
        <Box
          sx={{
            backgroundColor: "#F2F4F8",
            p: 2,
            borderRadius: 2,
          }}
        >
          <Typography color="gray">
            Total Stock
          </Typography>

          <Typography
            variant="h4"
            sx={{ color: "#081D49", fontWeight: "bold" }}
          >
            {totalStock}
          </Typography>
        </Box>

        <Box
          sx={{
            backgroundColor: "#FFF7E0",
            p: 2,
            borderRadius: 2,
          }}
        >
          <Typography color="gray">
            Low Stock
          </Typography>

          <Typography
            variant="h4"
            sx={{ color: "#B68B00", fontWeight: "bold" }}
          >
            {lowStock.length}
          </Typography>
        </Box>

        <Box
          sx={{
            backgroundColor: "#FEE2E2",
            p: 2,
            borderRadius: 2,
          }}
        >
          <Typography color="gray">
            Out of Stock
          </Typography>

          <Typography
            variant="h4"
            sx={{ color: "#DC2626", fontWeight: "bold" }}
          >
            {outOfStock.length}
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
          mb: 3,
        }}
      >
        <TextField
          label="Search Products"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          fullWidth
        />

        <TextField
          select
          label="Stock Status"
          size="small"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          sx={{ minWidth: 180 }}
        >
          <MenuItem value="all">All Products</MenuItem>
          <MenuItem value="available">In Stock</MenuItem>
          <MenuItem value="low">Low Stock</MenuItem>
          <MenuItem value="out">Out of Stock</MenuItem>
        </TextField>
      </Box>

      <TableContainer>
        <Table sx={{ minWidth: 700 }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#F2F4F8" }}>
              <TableCell>Image</TableCell>
              <TableCell>Product Name</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Stock</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredProducts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No products available
                </TableCell>
              </TableRow>
            ) : (
              filteredProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <Box
                      component="img"
                      src={product.image}
                      alt={product.name}
                      sx={{
                        width: 60,
                        height: 60,
                        objectFit: "contain",
                        borderRadius: 2,
                      }}
                    />
                  </TableCell>

                  <TableCell>{product.name}</TableCell>

                  <TableCell>{product.category}</TableCell>

                  <TableCell>
                    <Typography sx={{ fontWeight: "bold" }}>
                      {product.stock}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={getStatus(product.stock)}
                      color={getStatusColor(product.stock)}
                      size="small"
                    />
                  </TableCell>

                  <TableCell>
                    <Button
                      startIcon={<EditIcon />}
                      onClick={() => handleUpdate(product)}
                      sx={{
                        color: "#081D49",
                        fontWeight: "bold",
                        textTransform: "none",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Update Stock
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <UpdateStock
        open={open}
        handleClose={() => setOpen(false)}
        product={selectedProduct}
      />
    </Paper>
  );
}

export default InventoryTable;