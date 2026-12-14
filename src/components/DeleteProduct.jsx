import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
} from "@mui/material";

import useProducts from "../Hooks/useProducts";

function DeleteProductDialog({ open, handleClose, product }) {

  const { deleteProduct } = useProducts();

  function handleDelete() {
    if (!product) return;

    deleteProduct(product.id);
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
        sx={{ color: "#DC2626", fontWeight: "bold" }}
      >
        Delete Product
      </DialogTitle>

      <DialogContent>
        <Typography>
          Are you sure you want to delete
          {" "}{product?.name}?
        </Typography>

        <Typography sx={{ color: "gray", mt: 2 }}>
          This action cannot be undone.
        </Typography>
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button onClick={handleClose}>
          Cancel
        </Button>

        <Button
          variant="contained"
          color="error"
          onClick={handleDelete}
        >
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default DeleteProductDialog;