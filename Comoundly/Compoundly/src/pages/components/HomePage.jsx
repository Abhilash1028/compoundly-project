import React from "react";
import { Box, Typography, Paper } from "@mui/material";

const HomePage = () => {
  return (
    <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Welcome to Compoundly Dashboard
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Track your lending, borrowing, and calculate your interest all in one
        place.
      </Typography>
    </Paper>
  );
};

export default HomePage;
