import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Container,
  Paper,
  InputAdornment,
  IconButton,
  CircularProgress,
  Link,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  AccountCircle,
  Email,
  Lock,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import compoundlyLogo from "../assets/compoundly-logo.png";
import API_BASE_URL from "../config";

const RegisterCard = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [responseMsg, setResponseMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResponseMsg("");
    setErrorMsg("");
    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        setErrorMsg(result.detail || "Registration failed.");
      } else {
        setResponseMsg("Registration successful!");
        setTimeout(() => navigate("/login"), 1500);
      }
    } catch (err) {
      setErrorMsg("Something went wrong. Try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        p: 2,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={6}
          sx={{
            p: { xs: 3, sm: 4, md: 5 },
            borderRadius: 4,
            background: "white",
            boxShadow: "0 8px 32px rgba(31, 38, 135, 0.15)",
          }}
        >
          {/* Header and Logo */}
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <img
              src={compoundlyLogo}
              alt="Compoundly Logo"
              style={{ height: 60, marginBottom: 16 }}
            />
            <Typography variant="h4" fontWeight="700" color="primary.main">
              Create Account
            </Typography>
            <Typography variant="body1" sx={{ color: "text.secondary" }}>
              Register to manage your finances
            </Typography>
          </Box>

          <Box component="form" onSubmit={handleSubmit}>
            {/* Username */}
            <TextField
              fullWidth
              label="Username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              margin="normal"
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <AccountCircle color="primary" />
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 2, borderRadius: 2 }}
            />

            {/* Email */}
            <TextField
              fullWidth
              label="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              margin="normal"
              required
              type="email"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email color="primary" />
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 2 }}
            />

            {/* Password */}
            <TextField
              fullWidth
              label="Password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              type={showPassword ? "text" : "password"}
              margin="normal"
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock color="primary" />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{ mb: 2 }}
            />

            {/* Error & Success */}
            {errorMsg && (
              <Typography color="error" align="center" sx={{ mb: 2 }}>
                {errorMsg}
              </Typography>
            )}
            {responseMsg && (
              <Typography color="success.main" align="center" sx={{ mb: 2 }}>
                {responseMsg}
              </Typography>
            )}

            {/* Submit */}
            <Button
              fullWidth
              type="submit"
              variant="contained"
              size="large"
              disabled={isLoading}
              sx={{
                mt: 1,
                py: 1.5,
                fontWeight: 600,
                borderRadius: 2,
              }}
            >
              {isLoading ? <CircularProgress size={24} /> : "Sign Up"}
            </Button>

            {/* Redirect Link */}
            <Box sx={{ textAlign: "center", mt: 3 }}>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                Already have an account?{" "}
                <Link href="/login" sx={{ fontWeight: 600 }}>
                  Sign in
                </Link>
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default RegisterCard;
