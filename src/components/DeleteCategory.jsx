import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
} from "@mui/material";

import useCategories from "../Hooks/useCategories";
import useProducts from "../Hooks/useProducts";

function DeleteCategory({ open, handleClose, category }) {

  const { deleteCategory } = useCategories();
  const { products } = useProducts();

  const categoryProducts = products.filter(
    (product) => product.category === category?.name
  );

  const hasProducts = categoryProducts.length > 0;

  function handleDeleteCategory() {

    if (!category || hasProducts) return;

    deleteCategory(category.name);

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
        sx={{
          color: "#DC2626",
          fontWeight: "bold",
        }}
      >
        Delete Category
      </DialogTitle>

      <DialogContent>

        {hasProducts ? (
          <Typography sx={{ color: "#DC2626" }}>
            This category contains {categoryProducts.length} products.
            Please move or delete these products first.
          </Typography>
        ) : (
          <Typography>
            Are you sure you want to delete{" "}
            <strong>{category?.name}</strong>?
          </Typography>
        )}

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
          color="error"
          disabled={!category || hasProducts}
          onClick={handleDeleteCategory}
          sx={{
            fontWeight: "bold",
            textTransform: "none",
          }}
        >
          Delete
        </Button>

      </DialogActions>
    </Dialog>
  );
}

export default DeleteCategory;