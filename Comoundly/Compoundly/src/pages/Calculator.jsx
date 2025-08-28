import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Container,
  Paper,
  Grid,
  Card,
  CardContent,
  Divider,
  InputAdornment,
  CircularProgress,
  Alert,
} from "@mui/material";
import {
  DateRange,
  AttachMoney,
  CalendarToday,
  Percent,
  AccountBalance,
} from "@mui/icons-material";
// import compoundlyLogo from "../assets/compoundlyLogo";

// Your existing interest calculation logic (unchanged)
function calculateInterest(fromDate, toDate, amount, interestRate) {
  const months = [30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30];

  let today = new Date(toDate);
  let inputDate = new Date(fromDate);
  let interestMonth, interestDate, interestYear;

  let interestDetails = {
    date: inputDate.getDate(),
    month: inputDate.getMonth() + 1,
    year: inputDate.getFullYear(),
  };

  let currentYear = today.getFullYear();
  let currentMonth = today.getMonth() + 1;
  let currentDay = today.getDate();
  let overallInterest = 0;

  if (
    interestDetails.year > currentYear ||
    (interestDetails.month > currentMonth &&
      interestDetails.year === currentYear) ||
    (interestDetails.date > currentDay &&
      interestDetails.month === currentMonth &&
      interestDetails.year === currentYear)
  ) {
    return {
      interest: 0,
      totalAmount: amount,
      duration: "Invalid date range",
    };
  }

  interestYear = currentYear - interestDetails.year;
  if (currentMonth >= interestDetails.month) {
    interestMonth = currentMonth - interestDetails.month;
  } else {
    interestYear--;
    interestMonth = 12 + currentMonth - interestDetails.month;
  }

  if (currentDay >= interestDetails.date) {
    interestDate = currentDay - interestDetails.date;
  } else {
    interestMonth--;
    let days = months[currentMonth - 2] || 30;
    interestDate = days + currentDay - interestDetails.date;
    if (interestMonth < 0) {
      interestMonth = 11;
      interestYear--;
    }
  }

  // Calculator
  if (interestYear === 0) {
    let days = interestMonth * 30 + interestDate;
    let dayInterest = ((amount / 100) * interestRate) / 30;
    overallInterest += days * dayInterest;
    amount += days * dayInterest;
  } else {
    for (let i = interestYear; i >= 0; i--) {
      if (i > 1) {
        overallInterest += (amount / 100) * interestRate * 12;
        amount += (amount / 100) * interestRate * 12;
      } else if (i === 1 && interestMonth === 0) {
        let days = 360 + interestDate;
        let dayInterest = ((amount / 100) * interestRate) / 30;
        overallInterest += days * dayInterest;
        amount += days * dayInterest;
      } else if (i === 1 && interestMonth >= 1) {
        overallInterest += (amount / 100) * interestRate * 12;
        amount += (amount / 100) * interestRate * 12;
      } else if (i === 0 && interestMonth >= 1) {
        let days = interestMonth * 30 + interestDate;
        let dayInterest = ((amount / 100) * interestRate) / 30;
        overallInterest += days * dayInterest;
        amount += days * dayInterest;
      }
    }
  }

  const duration = `${interestYear} years, ${interestMonth} months, ${interestDate} days`;
  return {
    interest: overallInterest,
    totalAmount: amount,
    duration: duration,
  };
}

const Calculator = () => {
  const [formData, setFormData] = useState({
    fromDate: "",
    toDate: new Date().toISOString().split("T")[0],
    amount: "",
    interestRate: "",
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { fromDate, toDate, amount, interestRate } = formData;

      if (!fromDate || !toDate || !amount || !interestRate) {
        throw new Error("All fields are required");
      }

      const parsedAmount = parseFloat(amount);
      const parsedRate = parseFloat(interestRate);

      // if (isNaN(parsedAmount) throw new Error('Invalid amount');
      if (isNaN(parsedRate)) throw new Error("Invalid interest rate");

      const calculation = calculateInterest(
        fromDate,
        toDate,
        parsedAmount,
        parsedRate
      );

      if (calculation.duration === "Invalid date range") {
        throw new Error("Invalid date range");
      }

      setResult(calculation);
    } catch (err) {
      setError(err.message);
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)",
        py: 6,
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <img
            // src={compoundlyLogo}
            alt="Compoundly Logo"
            style={{ height: 60, marginBottom: 2 }}
          />
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 700,
              color: "primary.main",
              mb: 1,
            }}
          >
            Compoundly
          </Typography>
          <Typography variant="h6" sx={{ color: "text.secondary" }}>
            Compound Interest Calculator
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {/* Calculator Form */}
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
              <Typography
                variant="h5"
                component="h2"
                sx={{ mb: 3, fontWeight: 600 }}
              >
                Calculate Interest
              </Typography>

              {error && (
                <Alert severity="error" sx={{ mb: 3 }}>
                  {error}
                </Alert>
              )}

              <Box component="form" onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="From Date"
                      type="date"
                      name="fromDate"
                      value={formData.fromDate}
                      onChange={handleChange}
                      required
                      InputLabelProps={{ shrink: true }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <DateRange color="primary" />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="To Date"
                      type="date"
                      name="toDate"
                      value={formData.toDate}
                      onChange={handleChange}
                      required
                      InputLabelProps={{ shrink: true }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <CalendarToday color="primary" />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Principal Amount"
                      name="amount"
                      type="number"
                      value={formData.amount}
                      onChange={handleChange}
                      required
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <AttachMoney color="primary" />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Interest Rate (%)"
                      name="interestRate"
                      type="number"
                      value={formData.interestRate}
                      onChange={handleChange}
                      required
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Percent color="primary" />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <Button
                      fullWidth
                      variant="contained"
                      type="submit"
                      size="large"
                      disabled={loading}
                      sx={{
                        py: 1.5,
                        borderRadius: 2,
                        fontWeight: 600,
                        fontSize: "1rem",
                      }}
                    >
                      {loading ? (
                        <CircularProgress size={24} color="inherit" />
                      ) : (
                        "Calculate"
                      )}
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </Paper>
          </Grid>

          {/* Results Section */}
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 4, borderRadius: 3, height: "100%" }}>
              <Typography
                variant="h5"
                component="h2"
                sx={{ mb: 3, fontWeight: 600 }}
              >
                Calculation Results
              </Typography>

              {result ? (
                <Box>
                  <Card variant="outlined" sx={{ mb: 3 }}>
                    <CardContent>
                      <Typography
                        variant="h6"
                        color="text.secondary"
                        gutterBottom
                      >
                        Duration
                      </Typography>
                      <Typography
                        variant="h4"
                        component="div"
                        sx={{ fontWeight: 700 }}
                      >
                        {result.duration}
                      </Typography>
                    </CardContent>
                  </Card>

                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <Card variant="outlined">
                        <CardContent>
                          <Typography
                            variant="subtitle1"
                            color="text.secondary"
                          >
                            Principal Amount
                          </Typography>
                          <Typography variant="h5" sx={{ fontWeight: 600 }}>
                            ${parseFloat(formData.amount).toFixed(2)}
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <Card variant="outlined">
                        <CardContent>
                          <Typography
                            variant="subtitle1"
                            color="text.secondary"
                          >
                            Interest Earned
                          </Typography>
                          <Typography variant="h5" sx={{ fontWeight: 600 }}>
                            ${result.interest.toFixed(2)}
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>
                  </Grid>

                  <Divider sx={{ my: 3 }} />

                  <Card
                    sx={{
                      background:
                        "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
                      color: "white",
                    }}
                  >
                    <CardContent>
                      <Typography variant="subtitle1" color="inherit">
                        Total Amount
                      </Typography>
                      <Typography variant="h3" sx={{ fontWeight: 800 }}>
                        ${result.totalAmount.toFixed(2)}
                      </Typography>
                    </CardContent>
                  </Card>
                </Box>
              ) : (
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "60%",
                    textAlign: "center",
                  }}
                >
                  <AccountBalance
                    sx={{ fontSize: 80, color: "action.disabled", mb: 2 }}
                  />

                  <Typography variant="h6" color="text.secondary">
                    Enter your details to calculate compound interest
                  </Typography>
                </Box>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Calculator;
