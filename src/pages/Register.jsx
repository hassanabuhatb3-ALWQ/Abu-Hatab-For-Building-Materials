
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useUsers from "../Hooks/useUsers";

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button
} from "@mui/material";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { users, addUser } = useUsers();

  const navigate = useNavigate();

  function handleRegister(e) {

    e.preventDefault();

    console.log("Register clicked");
    console.log("Users:", users);

    const existingUser = users.find(
      (user) => user.email === email
    );

    if (existingUser) {
      alert("Email already exists");
      return;
    }

    const newUser = {
      name: name,
      email: email,
      password: password,
      role: "user"
    };

    addUser(newUser);

    console.log("User added:", email);

    alert("Account created successfully");

    navigate("/login");
  }

  return (
    <Box
      sx={{
        minHeight: "70vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F2F4F8",
        p: 2
      }}
    >
      <Paper
        sx={{
          width: "100%",
          maxWidth: 400,
          p: 4,
          borderRadius: 3
        }}
      >

        <Typography
          variant="h5"
          textAlign="center"
          color="#081D49"
          fontWeight="bold"
          mb={3}
        >
          Create Account
        </Typography>

        <Box
          component="form"
          onSubmit={handleRegister}
        >

          <TextField
            label="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
            margin="normal"
            required
          />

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
              color: "#F4BD24"
            }}
          >
            Register
          </Button>

          <Button
            type="button"
            fullWidth
            sx={{ mt: 2 }}
            onClick={() => navigate("/login")}
          >
            Already have an account? Login
          </Button>

        </Box>

      </Paper>
    </Box>
  );
}

export default Register;
