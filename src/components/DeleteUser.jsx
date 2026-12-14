
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
} from "@mui/material";

import useUsers from "../Hooks/useUsers";

function DeleteUser({ open, handleClose, user }) {
  const { deleteUser } = useUsers();

  const isMainAdmin = user?.email === "hasan@gmail.com";

  function handleDelete() {
    if (!user || isMainAdmin) {
      return;
    }

    deleteUser(user.email);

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
        Delete Account
      </DialogTitle>

      <DialogContent>
        <Typography>
          Are you sure you want to delete {user?.name}?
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
          disabled={!user || isMainAdmin}
        >
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default DeleteUser;
