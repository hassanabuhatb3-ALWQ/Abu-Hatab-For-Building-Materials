import { useState } from "react";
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

function AddCategory({ open, handleClose }) {

  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  const { categories, addCategory } = useCategories();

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

  function handleAddCategory() {

    if (!name.trim() || !image) {
      alert("Please enter category name and image");
      return;
    }

    const exists = categories.some(
      (category) =>
        category.name.trim().toLowerCase() ===
        name.trim().toLowerCase()
    );

    if (exists) {
      alert("Category already exists");
      return;
    }

    const newCategory = {
      name: name.trim(),
      image: image,
    };

    addCategory(newCategory);

    setName("");
    setImage("");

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
        Add New Category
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
          onClick={handleAddCategory}
          sx={{
            backgroundColor: "#F4BD24",
            color: "#081D49",
            fontWeight: "bold",
            textTransform: "none",
          }}
        >
          Add Category
        </Button>

      </DialogActions>
    </Dialog>
  );
}

export default AddCategory;