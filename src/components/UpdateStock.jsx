import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Typography,
  MenuItem,
} from "@mui/material";

import useProducts from "../Hooks/useProducts";

function UpdateStock({ open, handleClose, product }) {
  const { updateProduct } = useProducts();

  const [quantity, setQuantity] = useState("");
  const [operation, setOperation] = useState("add");

  useEffect(() => {
    if (open) {
      setQuantity("");
      setOperation("add");
    }
  }, [open, product]);

  const currentStock = Number(product?.stock || 0);

  const newStock =
    operation === "add"
      ? currentStock + Number(quantity)
      : currentStock - Number(quantity);

  function handleUpdateStock() {
    if (!product) return;

    if (
      !quantity ||
      Number(quantity) <= 0 ||
      !Number.isInteger(Number(quantity))
    ) {
      alert("Please enter a valid quantity");
      return;
    }

    if (newStock < 0) {
      alert("Insufficient stock");
      return;
    }

    const updatedProduct = {
      ...product,
      stock: newStock,
    };

    updateProduct(updatedProduct);
    handleClose();
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="xs"
    >
      <DialogTitle
        sx={{ color: "#081D49", fontWeight: "bold" }}
      >
        Update Stock
      </DialogTitle>

      <DialogContent>
        <Typography
          sx={{
            color: "#081D49",
            fontWeight: "bold",
            mb: 2,
          }}
        >
          {product?.name}
        </Typography>

        <TextField
          label="Current Stock"
          value={currentStock}
          fullWidth
          margin="normal"
          disabled
        />

        <TextField
          select
          label="Operation"
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
          fullWidth
          margin="normal"
        >
          <MenuItem value="add">Add Stock</MenuItem>
          <MenuItem value="remove">Remove Stock</MenuItem>
        </TextField>

        <TextField
          label="Quantity"
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          fullWidth
          margin="normal"
        />

        <Typography
          sx={{
            color: newStock < 0 ? "#DC2626" : "#15803D",
            fontWeight: "bold",
            mt: 2,
          }}
        >
          New Stock: {newStock}
        </Typography>
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button
          onClick={handleClose}
          sx={{
            color: "#081D49",
            textTransform: "none",
          }}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleUpdateStock}
          sx={{
            backgroundColor: "#F4BD24",
            color: "#081D49",
            fontWeight: "bold",
            textTransform: "none",
          }}
        >
          Update Stock
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default UpdateStock;