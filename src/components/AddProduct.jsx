import { useState } from "react";
import {
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
} from "@mui/material";

import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import useProducts from "../Hooks/useProducts";
import useCategories from "../Hooks/useCategories";

function AddProduct({ open, handleClose }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState("");

  const { addProduct } = useProducts();
  const { categories } = useCategories();

  function handleImageChange(e) {
    const file = e.target.files[0];

    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setImage(reader.result);
      };

      reader.readAsDataURL(file);
    }
  }

  function handleAddProduct(e) {
    e.preventDefault();

    if (
      !name.trim() ||
      !category.trim() ||
      !image ||
      price === "" ||
      stock === "" ||
      !Number.isFinite(Number(price)) ||
      Number(price) <= 0 ||
      Number(stock) < 0 ||
      !Number.isInteger(Number(stock))
    ) {
      alert("Please enter valid product details");
      return;
    }

    const categoryExists = categories.some(
      (item) => item.name === category
    );

    if (!categoryExists) {
      alert("Please select an available category");
      return;
    }

    const newProduct = {
      id: crypto.randomUUID(),
      name: name.trim(),
      category: category.trim(),
      price: Number(price),
      stock: Number(stock),
      image: image,
    };

    addProduct(newProduct);

    setName("");
    setCategory("");
    setPrice("");
    setStock("");
    setImage("");

    handleClose();
  }

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle
        sx={{
          color: "#081D49",
          fontWeight: "bold",
        }}
      >
        Add New Product
      </DialogTitle>

      <DialogContent>
        <Box
          sx={{
            border: "2px dashed #CBD5E1",
            borderRadius: 3,
            p: 3,
            mt: 2,
            textAlign: "center",
          }}
        >
          {image && (
            <Box
              component="img"
              src={image}
              alt="Product Preview"
              sx={{
                width: "100%",
                height: 180,
                objectFit: "contain",
                mb: 2,
              }}
            />
          )}

          <Button
            component="label"
            variant="contained"
            startIcon={<CloudUploadIcon />}
            sx={{
              backgroundColor: "#081D49",
              color: "white",
              textTransform: "none",
            }}
          >
            {image ? "Change Image" : "Upload Image"}

            <input
              type="file"
              hidden
              accept="image/*"
              onChange={handleImageChange}
            />
          </Button>
        </Box>

        <TextField
          label="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          fullWidth
          margin="normal"
        />

        <TextField
          select
          label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          fullWidth
          margin="normal"
        >
          {categories.map((item) => (
            <MenuItem key={item.name} value={item.name}>
              {item.name}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          label="Price (JD)"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          fullWidth
          margin="normal"
        />

        <TextField
          label="Stock Quantity"
          type="number"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          fullWidth
          margin="normal"
        />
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
          onClick={handleAddProduct}
          sx={{
            backgroundColor: "#F4BD24",
            color: "#081D49",
            fontWeight: "bold",
            textTransform: "none",
          }}
        >
          Add Product
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default AddProduct;