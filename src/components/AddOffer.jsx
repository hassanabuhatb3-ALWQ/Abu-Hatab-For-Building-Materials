import { useState } from "react";
import {
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Typography,
} from "@mui/material";

import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import useOffers from "../Hooks/useOffers";

function AddOffer({ open, handleClose }) {
  const { addOffer } = useOffers();

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [oldPrice, setOldPrice] = useState("");
  const [newPrice, setNewPrice] = useState("");

  const discount =
    Number(oldPrice) > Number(newPrice) &&
    Number(newPrice) > 0
      ? Math.round(
          ((Number(oldPrice) - Number(newPrice)) /
            Number(oldPrice)) * 100
        )
      : 0;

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

  function handleAddOffer() {
    if (
      !name.trim() ||
      !image ||
      !oldPrice ||
      !newPrice ||
      !Number.isFinite(Number(oldPrice)) ||
      !Number.isFinite(Number(newPrice)) ||
      Number(newPrice) <= 0 ||
      Number(newPrice) >= Number(oldPrice)
    ) {
      alert("Please enter valid offer details");
      return;
    }

    const newOffer = {
      id: Date.now(),
      name: name.trim(),
      image: image,
      oldPrice: Number(oldPrice),
      newPrice: Number(newPrice),
    };

    addOffer(newOffer);

    setName("");
    setImage("");
    setOldPrice("");
    setNewPrice("");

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
        sx={{ color: "#081D49", fontWeight: "bold" }}
      >
        Add Offer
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
            Upload Image

            <input
              type="file"
              hidden
              accept="image/*"
              onChange={handleImageChange}
            />
          </Button>
        </Box>

        <TextField
          label="Offer Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          fullWidth
          margin="normal"
        />

        <TextField
          label="Old Price (JD)"
          type="number"
          value={oldPrice}
          onChange={(e) => setOldPrice(e.target.value)}
          fullWidth
          margin="normal"
        />

        <TextField
          label="New Price (JD)"
          type="number"
          value={newPrice}
          onChange={(e) => setNewPrice(e.target.value)}
          fullWidth
          margin="normal"
        />

        <Typography
          sx={{
            color: "#15803D",
            fontWeight: "bold",
            mt: 2,
          }}
        >
          Discount: {discount}%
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
          onClick={handleAddOffer}
          sx={{
            backgroundColor: "#F4BD24",
            color: "#081D49",
            fontWeight: "bold",
            textTransform: "none",
          }}
        >
          Add Offer
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default AddOffer;