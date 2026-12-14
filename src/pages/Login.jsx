
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useUsers from "../Hooks/useUsers";
import useAuth from "../Hooks/useAuth";

import { Box, Paper, Typography, TextField, Button } from "@mui/material";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { users } = useUsers();
  const { login } = useAuth();

  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();

    const foundUser = users.find(
      (user) =>
        user.email.toLowerCase() === email.trim().toLowerCase() &&
        user.password === password
    );

    if (!foundUser) {
      alert("Invalid email or password");
      return;
    }

    login({
      name: foundUser.name,
      email: foundUser.email,
      role: foundUser.role,
    });

    if (
      foundUser.role === "admin" ||
      foundUser.role === "employee"
    ) {
      navigate("/dashboard");
    } else {
      navigate("/");
    }
  }

  return (
    <Box
      sx={{
        minHeight: "70vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F2F4F8",
        p: 2,
      }}
    >
      <Paper
        sx={{
          width: "100%",
          maxWidth: 400,
          p: 4,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h5"
          textAlign="center"
          color="#081D49"
          fontWeight="bold"
          mb={3}
        >
          Welcome Back
        </Typography>

        <Box component="form" onSubmit={handleLogin}>
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            margin="normal"
            required
          />

          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
            margin="normal"
            required
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              mt: 3,
              backgroundColor: "#081D49",
              color: "#F4BD24",
            }}
          >
            Login
          </Button>

          <Button
            fullWidth
            sx={{ mt: 2 }}
            onClick={() => navigate("/register")}
          >
            Don't have an account? Register
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}

export default Login;
