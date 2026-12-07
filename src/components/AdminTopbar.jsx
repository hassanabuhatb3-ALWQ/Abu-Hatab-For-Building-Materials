import { Box, Typography, Avatar } from "@mui/material";
import useAuth from "../Hooks/useAuth";

function AdminTopbar() {

  const { user } = useAuth();

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "white",
        px: 3,
        py: 2,
        gap: 2,
        borderBottom: "1px solid #E2E8F0",
      }}
    >
      <Typography
        variant="h6"
        sx={{
          color: "#081D49",
          fontWeight: "bold",
        }}
      >
        Store Management
      </Typography>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Avatar
          sx={{
            backgroundColor: "#081D49",
            color: "#F4BD24",
          }}
        >
          {user?.name?.charAt(0).toUpperCase()}
        </Avatar>

        <Box>
          <Typography sx={{ fontWeight: "bold" }}>
            {user?.name}
          </Typography>

          <Typography variant="caption" color="gray">
            Administrator
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default AdminTopbar;