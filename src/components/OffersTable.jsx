import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  IconButton,
  Chip,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import useOffers from "../Hooks/useOffers";
import AddOffer from "./AddOffer";
import EditOffer from "./EditOffer";
import DeleteOffer from "./DeleteOffer";

function OffersTable() {
  const { offers } = useOffers();

  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState(null);

  function handleEdit(offer) {
    setSelectedOffer(offer);
    setEditOpen(true);
  }

  function handleDelete(offer) {
    setSelectedOffer(offer);
    setDeleteOpen(true);
  }

  return (
    <Paper
      elevation={0}
      sx={{
        mt: 4,
        p: { xs: 2, md: 3 },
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
        <Box>
          <Typography
            variant="h5"
            sx={{ color: "#081D49", fontWeight: "bold" }}
          >
            Offers Management
          </Typography>

          <Typography sx={{ color: "gray", mt: 1 }}>
            Total Offers: {offers.length}
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpen(true)}
          sx={{
            backgroundColor: "#F4BD24",
            color: "#081D49",
            fontWeight: "bold",
            textTransform: "none",
          }}
        >
          Add Offer
        </Button>
      </Box>

      <TableContainer>
        <Table sx={{ minWidth: 750 }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#F2F4F8" }}>
              <TableCell>Image</TableCell>
              <TableCell>Offer Name</TableCell>
              <TableCell>Old Price</TableCell>
              <TableCell>New Price</TableCell>
              <TableCell>Discount</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {offers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No offers available
                </TableCell>
              </TableRow>
            ) : (
              offers.map((offer) => (
                <TableRow key={offer.id}>
                  <TableCell>
                    <Box
                      component="img"
                      src={offer.image}
                      alt={offer.name}
                      sx={{
                        width: 70,
                        height: 70,
                        objectFit: "contain",
                        borderRadius: 2,
                      }}
                    />
                  </TableCell>

                  <TableCell>{offer.name}</TableCell>

                  <TableCell>
                    <Typography
                      sx={{
                        color: "gray",
                        textDecoration: "line-through",
                      }}
                    >
                      {offer.oldPrice.toFixed(2)} JD
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography
                      sx={{
                        color: "#15803D",
                        fontWeight: "bold",
                      }}
                    >
                      {offer.newPrice.toFixed(2)} JD
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={`${Math.round(
                        ((offer.oldPrice - offer.newPrice) /
                          offer.oldPrice) *
                          100
                      )}%`}
                      color="error"
                      size="small"
                    />
                  </TableCell>

                  <TableCell>
                    <IconButton
                      onClick={() => handleEdit(offer)}
                      sx={{ color: "#081D49" }}
                    >
                      <EditIcon />
                    </IconButton>

                    <IconButton
                      onClick={() => handleDelete(offer)}
                      sx={{ color: "#DC2626" }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <AddOffer
        open={open}
        handleClose={() => setOpen(false)}
      />

      <EditOffer
        open={editOpen}
        handleClose={() => setEditOpen(false)}
        offer={selectedOffer}
      />

      <DeleteOffer
        open={deleteOpen}
        handleClose={() => setDeleteOpen(false)}
        offer={selectedOffer}
      />
    </Paper>
  );
}

export default OffersTable;