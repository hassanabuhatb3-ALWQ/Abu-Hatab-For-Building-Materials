import { useState } from "react";

import {
  Paper,
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import AddProductDialog from "./AddProductDialog";
import EditProductDialog from "./EditProduct";
import DeleteProductDialog from "./DeleteProductDialog";

import useProducts from "../Hooks/useProducts";

function ProductsTable() {
  const { products } = useProducts();

  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);

  function handleOpen() {
    setOpen(true);
  }

  function handleClose() {
    setOpen(false);
  }

  function handleEdit(product) {
    setSelectedProduct(product);
    setEditOpen(true);
  }

  function handleEditClose() {
    setEditOpen(false);
  }

  function handleDelete(product) {
    setSelectedProduct(product);
    setDeleteOpen(true);
  }

  function handleDeleteClose() {
    setDeleteOpen(false);
  }

  return (
    <Paper
      elevation={0}
      sx={{
        mt: 4,
        p: 3,
        borderRadius: 3,
        border: "1px solid #E2E8F0",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mb: 3,
        }}
      >
        <Typography
          variant="h6"
          sx={{
            color: "#081D49",
            fontWeight: "bold",
          }}
        >
          Products Management
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleOpen}
          sx={{
            backgroundColor: "#F4BD24",
            color: "#081D49",
            textTransform: "none",
          }}
        >
          Add Product
        </Button>
      </Box>

      <TableContainer>
        <Table size="small">
          <TableHead sx={{ backgroundColor: "#F2F4F8" }}>
            <TableRow>
              <TableCell>Product</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Stock</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    {product.image && (
                      <Box
                        component="img"
                        src={product.image}
                        alt={product.name}
                        sx={{
                          width: 50,
                          height: 50,
                          objectFit: "contain",
                          borderRadius: 2,
                        }}
                      />
                    )}

                    <Typography>{product.name}</Typography>
                  </Box>
                </TableCell>

                <TableCell>{product.category}</TableCell>

                <TableCell sx={{ whiteSpace: "nowrap" }}>
                  {product.price} JD
                </TableCell>

                <TableCell>{product.stock}</TableCell>

                <TableCell>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <IconButton
                      size="small"
                      aria-label="Edit product"
                      onClick={() => handleEdit(product)}
                      sx={{ color: "#081D49" }}
                    >
                      <EditIcon />
                    </IconButton>

                    <IconButton
                      size="small"
                      aria-label="Delete product"
                      onClick={() => handleDelete(product)}
                      sx={{ color: "#DC2626" }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))}

            {products.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No products available
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <AddProductDialog open={open} handleClose={handleClose} />

      <EditProductDialog
        open={editOpen}
        handleClose={handleEditClose}
        product={selectedProduct}
      />

      <DeleteProductDialog
        open={deleteOpen}
        handleClose={handleDeleteClose}
        product={selectedProduct}
      />
    </Paper>
  );
}

export default ProductsTable;
