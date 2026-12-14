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
import useCategories from "../Hooks/useCategories";
import useProducts from "../Hooks/useProducts";

function EditCategory({ open, handleClose, category }) {

  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  const { categories, updateCategory } = useCategories();
  const { products, updateProduct } = useProducts();

  useEffect(() => {
    if (category && open) {
      setName(category.name);
      setImage(category.image);
    }
  }, [category, open]);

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

  function handleEditCategory() {

    if (!category) return;

    if (!name.trim() || !image) {
      alert("Please enter category name and image");
      return;
    }

    const exists = categories.some(
      (item) =>
        item.name !== category.name &&
        item.name.trim().toLowerCase() ===
        name.trim().toLowerCase()
    );

    if (exists) {
      alert("Category already exists");
      return;
    }

    const updatedCategory = {
      ...category,
      name: name.trim(),
      image: image,
    };

    if (category.name !== updatedCategory.name) {
      products
        .filter((product) => product.category === category.name)
        .forEach((product) => {
          updateProduct({
            ...product,
            category: updatedCategory.name,
          });
        });
    }

    updateCategory(category.name, updatedCategory);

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
        Edit Category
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
              src={
                image.startsWith("data:")
                  ? image
                  : `/categories/${image}`
              }
              alt="Category Preview"
              sx={{
                width: "100%",
                height: 200,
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
          label="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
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
          onClick={handleEditCategory}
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

export default EditCategory;