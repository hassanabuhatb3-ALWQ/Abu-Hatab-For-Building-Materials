
import { useState, useEffect } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
} from "@mui/material";

import useUsers from "../Hooks/useUsers";

function EditUser({ open, handleClose, user }) {
  const { users, updateUser } = useUsers();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");

  const isMainAdmin = user?.email === "hasan@gmail.com";

  useEffect(() => {
    if (user && open) {
      setName(user.name);
      setEmail(user.email);
      setPassword("");
      setRole(user.role);
    }
  }, [user, open]);

  function handleEdit() {
    if (!user || isMainAdmin) {
      return;
    }

    if (!name.trim() || !email.trim()) {
      alert("Please fill all fields");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      alert("Please enter a valid email");
      return;
    }

    const existingUser = users.find(
      (item) =>
        item.email.toLowerCase() === email.trim().toLowerCase() &&
        item.email !== user.email
    );

    if (existingUser) {
      alert("Email already exists");
      return;
    }

    if (password && password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    const updatedUser = {
      ...user,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: password || user.password,
      role,
    };

    updateUser(user.email, updatedUser);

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
        Edit Account
      </DialogTitle>

      <DialogContent>
        <TextField
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={isMainAdmin}
          fullWidth
          margin="normal"
        />

        <TextField
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isMainAdmin}
          fullWidth
          margin="normal"
        />

        <TextField
          label="New Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          helperText="Leave empty to keep current password"
          disabled={isMainAdmin}
          fullWidth
          margin="normal"
        />

        <TextField
          select
          label="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          disabled={isMainAdmin}
          fullWidth
          margin="normal"
        >
          <MenuItem value="user">
            Customer
          </MenuItem>

          <MenuItem value="employee">
            Employee
          </MenuItem>

          <MenuItem value="admin">
            Admin
          </MenuItem>
        </TextField>
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button onClick={handleClose}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleEdit}
          disabled={isMainAdmin}
          sx={{
            backgroundColor: "#081D49",
            color: "white",
          }}
        >
          Save Changes
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default EditUser;
