
import { useState } from "react";

import {
  Box,
  Paper,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  TextField,
  MenuItem,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import useUsers from "../Hooks/useUsers";

import AddUser from "./AddUser";
import EditUser from "./EditUser";
import DeleteUser from "./DeleteUser";

function UsersTable() {
  const { users } = useUsers();

  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [filter, setFilter] = useState("all");

  const filteredUsers =
    filter === "all"
      ? users
      : users.filter((user) => user.role === filter);

  function handleEdit(user) {
    setSelectedUser(user);
    setEditOpen(true);
  }

  function handleDelete(user) {
    setSelectedUser(user);
    setDeleteOpen(true);
  }

  function getRoleName(role) {
    if (role === "admin") return "Admin";
    if (role === "employee") return "Employee";
    return "Customer";
  }

  function getRoleColor(role) {
    if (role === "admin") return "#B68B00";
    if (role === "employee") return "#081D49";
    return "#15803D";
  }

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, md: 3 },
        mt: 4,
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
        <Typography
          variant="h6"
          sx={{
            color: "#081D49",
            fontWeight: "bold",
          }}
        >
          Users Management
        </Typography>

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
          Add Account
        </Button>
      </Box>

      <Box sx={{ mb: 3 }}>
        <TextField
          select
          label="Account Type"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          size="small"
          sx={{
            width: { xs: "100%", sm: 220 },
          }}
        >
          <MenuItem value="all">
            All Accounts
          </MenuItem>

          <MenuItem value="user">
            Customers
          </MenuItem>

          <MenuItem value="employee">
            Employees
          </MenuItem>

          <MenuItem value="admin">
            Admins
          </MenuItem>
        </TextField>
      </Box>

      <TableContainer>
        <Table sx={{ minWidth: 500 }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#F2F4F8" }}>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredUsers.map((user) => (
              <TableRow key={user.email}>
                <TableCell>{user.name}</TableCell>

                <TableCell>{user.email}</TableCell>

                <TableCell>
                  <Chip
                    label={getRoleName(user.role)}
                    size="small"
                    sx={{
                      backgroundColor: getRoleColor(user.role),
                      color: "white",
                      fontWeight: "bold",
                    }}
                  />
                </TableCell>

                <TableCell>
                  <Box sx={{ display: "flex" }}>
                    <IconButton
                      aria-label="Edit account"
                      onClick={() => handleEdit(user)}
                      disabled={user.email === "hasan@gmail.com"}
                      sx={{ color: "#081D49" }}
                    >
                      <EditIcon />
                    </IconButton>

                    <IconButton
                      aria-label="Delete account"
                      onClick={() => handleDelete(user)}
                      disabled={user.email === "hasan@gmail.com"}
                      sx={{ color: "#DC2626" }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))}

            {filteredUsers.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No accounts available
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <AddUser
        open={open}
        handleClose={() => setOpen(false)}
      />

      <EditUser
        open={editOpen}
        handleClose={() => setEditOpen(false)}
        user={selectedUser}
      />

      <DeleteUser
        open={deleteOpen}
        handleClose={() => setDeleteOpen(false)}
        user={selectedUser}
      />
    </Paper>
  );
}

export default UsersTable;
