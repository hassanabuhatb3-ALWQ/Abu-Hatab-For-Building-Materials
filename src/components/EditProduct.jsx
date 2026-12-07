import { useState, useEffect } from "react";

import {
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";

import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import useProducts from "../Hooks/useProducts";

function EditProductDialog({ open, handleClose, product }) {

  const { updateProduct } = useProducts();

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    if (open && product) {
      setName(product.name);
      setCategory(product.category);
      setPrice(product.price);
      setStock(product.stock);
      setImage(product.image);
    }
  }, [product, open]);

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

  function handleUpdateProduct() {

    if (!product) return;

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

    const updatedProduct = {
      ...product,
      name: name.trim(),
      category: category.trim(),
      price: Number(price),
      stock: Number(stock),
      image: image,
    };

    updateProduct(updatedProduct);

    handleClose();
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
    >

      <DialogTitle
        sx={{
          color: "#081D49",
          fontWeight: "bold",
        }}
      >
        Edit Product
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
              alt={name}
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
              textTransform: "none",
            }}
          >
            Change Image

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
          label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          fullWidth
          margin="normal"
        />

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
          onClick={handleUpdateProduct}
          sx={{
            backgroundColor: "#F4BD24",
            color: "#081D49",
            fontWeight: "bold",
            textTransform: "none",
          }}
        >
          Save Changes
        </Button>

      </DialogActions>

    </Dialog>
  );
}

export default EditProductDialog;