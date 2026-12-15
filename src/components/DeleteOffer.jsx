import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
} from "@mui/material";

import useOffers from "../Hooks/useOffers";

function DeleteOffer({ open, handleClose, offer }) {
  const { deleteOffer } = useOffers();

  function handleDelete() {
    if (!offer) return;

    deleteOffer(offer.id);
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
        Delete Offer
      </DialogTitle>

      <DialogContent>
        <Typography>
          Are you sure you want to delete "{offer?.name}"?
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
          color="error"
          onClick={handleDelete}
          disabled={!offer}
          sx={{ textTransform: "none" }}
        >
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default DeleteOffer;