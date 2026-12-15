import { useState, useEffect } from "react";

import {
  Box,
  Paper,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  IconButton,
  Chip,
  TableContainer,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

function OrdersTable() {
  const [orders, setOrders] = useState(() => {
    try {
      const savedOrders = localStorage.getItem("orders");
      return savedOrders ? JSON.parse(savedOrders) : [];
    } catch {
      return [];
    }
  });

  const [open, setOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const [customer, setCustomer] = useState("");
  const [phone, setPhone] = useState("");
  const [details, setDetails] = useState("");
  const [total, setTotal] = useState("");
  const [status, setStatus] = useState("Pending");

  useEffect(() => {
    try {
      localStorage.setItem("orders", JSON.stringify(orders));
    } catch {
      alert("Unable to save orders");
    }
  }, [orders]);

  function handleAdd() {
    setSelectedOrder(null);
    setCustomer("");
    setPhone("");
    setDetails("");
    setTotal("");
    setStatus("Pending");
    setOpen(true);
  }

  function handleEdit(order) {
    setSelectedOrder(order);
    setCustomer(order.customer);
    setPhone(order.phone);
    setDetails(order.details);
    setTotal(order.total);
    setStatus(order.status);
    setOpen(true);
  }

  function handleClose() {
    setOpen(false);
  }

  function handleSave() {
    if (
      !customer.trim() ||
      !phone.trim() ||
      !details.trim() ||
      total === "" ||
      !Number.isFinite(Number(total)) ||
      Number(total) <= 0
    ) {
      alert("Please enter valid order details");
      return;
    }

    const newOrder = {
      id: selectedOrder ? selectedOrder.id : Date.now(),
      customer: customer.trim(),
      phone: phone.trim(),
      details: details.trim(),
      total: Number(total),
      status: status,
      date: selectedOrder
        ? selectedOrder.date
        : new Date().toLocaleDateString("en-GB"),
    };

    if (selectedOrder) {
      setOrders((prev) =>
        prev.map((order) =>
          order.id === selectedOrder.id ? newOrder : order
        )
      );
    } else {
      setOrders((prev) => [...prev, newOrder]);
    }

    handleClose();
  }

  function handleDelete(id) {
    if (window.confirm("Are you sure you want to delete this order?")) {
      setOrders((prev) =>
        prev.filter((order) => order.id !== id)
      );
    }
  }

  function getStatusColor(status) {
    if (status === "Completed") return "success";
    if (status === "Cancelled") return "error";
    if (status === "Processing") return "info";

    return "warning";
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
            sx={{
              color: "#081D49",
              fontWeight: "bold",
            }}
          >
            Orders Management
          </Typography>

          <Typography sx={{ color: "gray", mt: 1 }}>
            Total Orders: {orders.length}
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAdd}
          sx={{
            backgroundColor: "#F4BD24",
            color: "#081D49",
            fontWeight: "bold",
            textTransform: "none",
          }}
        >
          Add Order
        </Button>
      </Box>

      <TableContainer>
        <Table sx={{ minWidth: 850 }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#F2F4F8" }}>
              <TableCell>Customer</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Order Details</TableCell>
              <TableCell>Total (JD)</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {orders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No orders available
                </TableCell>
              </TableRow>
            ) : (
              orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>{order.customer}</TableCell>

                  <TableCell>{order.phone}</TableCell>

                  <TableCell
                    sx={{
                      maxWidth: 250,
                      overflowWrap: "anywhere",
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {order.details}
                  </TableCell>

                  <TableCell>
                    {order.total.toFixed(2)} JD
                  </TableCell>

                  <TableCell>{order.date}</TableCell>

                  <TableCell>
                    <Chip
                      label={order.status}
                      color={getStatusColor(order.status)}
                      size="small"
                    />
                  </TableCell>

                  <TableCell>
                    <IconButton
                      onClick={() => handleEdit(order)}
                      sx={{ color: "#081D49" }}
                    >
                      <EditIcon />
                    </IconButton>

                    <IconButton
                      onClick={() => handleDelete(order.id)}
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
          {selectedOrder ? "Edit Order" : "Add Order"}
        </DialogTitle>

        <DialogContent>
          <TextField
            label="Customer Name"
            value={customer}
            onChange={(e) => setCustomer(e.target.value)}
            fullWidth
            margin="normal"
          />

          <TextField
            label="Phone Number"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            fullWidth
            margin="normal"
          />

          <TextField
            label="Order Details"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            fullWidth
            margin="normal"
            multiline
            rows={3}
          />

          <TextField
            label="Total (JD)"
            type="number"
            value={total}
            onChange={(e) => setTotal(e.target.value)}
            fullWidth
            margin="normal"
          />

          <TextField
            select
            label="Order Status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            fullWidth
            margin="normal"
          >
            <MenuItem value="Pending">Pending</MenuItem>

            <MenuItem value="Processing">Processing</MenuItem>

            <MenuItem value="Completed">Completed</MenuItem>

            <MenuItem value="Cancelled">Cancelled</MenuItem>
          </TextField>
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
            onClick={handleSave}
            sx={{
              backgroundColor: "#F4BD24",
              color: "#081D49",
              fontWeight: "bold",
              textTransform: "none",
            }}
          >
            {selectedOrder ? "Save Changes" : "Add Order"}
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}

export default OrdersTable;