import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Grid,
  Alert,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Divider,
  IconButton,
  Tooltip,
  useTheme,
  InputAdornment,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import {
  MonetizationOn,
  CalendarToday,
  Percent,
  AccessTime,
  Category,
  Add,
  Edit,
  Delete,
  ArrowBack,
} from "@mui/icons-material";
import API_BASE_URL from "../../config";
import { useNavigate } from "react-router-dom";

const AccountLoans = () => {
  const { account_id } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    amount: "",
    interest_rate: "",
    duration_months: "",
    start_date: "",
    type: "personal", // Default type
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);

  const token =
    localStorage.getItem("authToken") || sessionStorage.getItem("authToken");

  const fetchLoans = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/accounts/${account_id}/loans`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setLoans(data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch loans");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLoans();
  }, [account_id]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE_URL}/accounts/${account_id}/loans`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Loan application failed");

      setSuccess(true);
      setError("");
      setForm({
        amount: "",
        interest_rate: "",
        duration_months: "",
        start_date: "",
        type: "personal",
      });
      fetchLoans();
      setOpenDialog(false);
    } catch (err) {
      setError(err.message);
      setSuccess(false);
    }
  };

  const getStatusChip = (status) => {
    let color = "default";
    if (status === "active") color = "success";
    if (status === "pending") color = "warning";
    if (status === "rejected") color = "error";

    return (
      <Chip
        label={status}
        color={color}
        size="small"
        sx={{ textTransform: "capitalize" }}
      />
    );
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 4 }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate(-1)}
          sx={{ mr: 2 }}
        >
          Back
        </Button>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setOpenDialog(true)}
          sx={{ ml: "auto" }}
        >
          New Loan
        </Button>
      </Box>

      <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
        Loan Management
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" gutterBottom>
        Account #{account_id}
      </Typography>

      {success && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Loan applied successfully!
        </Alert>
      )}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Typography variant="h6" gutterBottom sx={{ mt: 4, fontWeight: 600 }}>
        Existing Loans
      </Typography>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
          <CircularProgress size={60} />
        </Box>
      ) : loans.length > 0 ? (
        <Paper
          elevation={3}
          sx={{ borderRadius: 2, overflow: "hidden", mb: 4 }}
        >
          <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: theme.palette.grey[100] }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Type</TableCell>
                  <TableCell sx={{ fontWeight: 700 }} align="right">
                    Amount
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Interest Rate</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Duration</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Start Date</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 700 }} align="center">
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loans.map((loan) => (
                  <TableRow
                    key={loan.id}
                    hover
                    sx={{ "&:last-child td": { border: 0 } }}
                  >
                    <TableCell>
                      <Chip
                        label={loan.type}
                        variant="outlined"
                        sx={{ textTransform: "capitalize" }}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Typography fontWeight={600}>
                        ₹{loan.amount?.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell>{loan.interest_rate}%</TableCell>
                    <TableCell>{loan.duration_months} months</TableCell>
                    <TableCell>{loan.start_date}</TableCell>
                    <TableCell>
                      {getStatusChip(loan.status || "active")}
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title="Edit">
                        <IconButton sx={{ color: theme.palette.info.main }}>
                          <Edit fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton sx={{ color: theme.palette.error.main }}>
                          <Delete fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      ) : (
        <Card sx={{ textAlign: "center", p: 4, mb: 4 }}>
          <MonetizationOn
            sx={{ fontSize: 60, color: theme.palette.grey[400], mb: 2 }}
          />
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No loans found for this account
          </Typography>
          <Button
            variant="outlined"
            startIcon={<Add />}
            onClick={() => setOpenDialog(true)}
            sx={{ mt: 2 }}
          >
            Apply for a Loan
          </Button>
        </Card>
      )}

      {/* New Loan Dialog */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Apply for New Loan</DialogTitle>
        <DialogContent>
          <Box component="form" onSubmit={handleSubmit} sx={{ pt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Amount"
                  name="amount"
                  type="number"
                  fullWidth
                  required
                  value={form.amount}
                  onChange={handleChange}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">₹</InputAdornment>
                    ),
                  }}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Interest Rate"
                  name="interest_rate"
                  type="number"
                  fullWidth
                  required
                  value={form.interest_rate}
                  onChange={handleChange}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">%</InputAdornment>
                    ),
                  }}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Duration (months)"
                  name="duration_months"
                  type="number"
                  fullWidth
                  required
                  value={form.duration_months}
                  onChange={handleChange}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">months</InputAdornment>
                    ),
                  }}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Start Date"
                  name="start_date"
                  type="date"
                  fullWidth
                  required
                  value={form.start_date}
                  onChange={handleChange}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  select
                  label="Loan Type"
                  name="type"
                  fullWidth
                  required
                  value={form.type}
                  onChange={handleChange}
                  SelectProps={{
                    native: true,
                  }}
                >
                  <option value="personal">Personal Loan</option>
                  <option value="home">Home Loan</option>
                  <option value="car">Car Loan</option>
                  <option value="education">Education Loan</option>
                </TextField>
              </Grid>
            </Grid>
            <DialogActions sx={{ mt: 3 }}>
              <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
              <Button type="submit" variant="contained">
                Apply
              </Button>
            </DialogActions>
          </Box>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default AccountLoans;

// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import {
//   Box,
//   Typography,
//   Card,
//   CardContent,
//   TextField,
//   Button,
//   Grid,
//   Alert,
// } from "@mui/material";
// import API_BASE_URL from "../../config";

// const AccountLoans = () => {
//   const { account_id } = useParams();
//   const [loans, setLoans] = useState([]);
//   const [form, setForm] = useState({
//     amount: "",
//     interest_rate: "",
//     duration_months: "",
//     start_date: "",
//     type: "",
//   });
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState(false);

//   const token =
//     localStorage.getItem("authToken") || sessionStorage.getItem("authToken");

//   const fetchLoans = async () => {
//     try {
//       const res = await fetch(`${API_BASE_URL}/accounts/${account_id}/loans`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       const data = await res.json();
//       setLoans(data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchLoans();
//   }, [account_id]);

//   const handleChange = (e) => {
//     setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await fetch(`${API_BASE_URL}/accounts/${account_id}/loans`, {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${token}`,
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(form),
//       });

//       if (!res.ok) throw new Error("Loan application failed");

//       setSuccess(true);
//       setForm({
//         amount: "",
//         interest_rate: "",
//         duration_months: "",
//         start_date: "",
//         type: "",
//       });
//       fetchLoans(); // Refresh loan list
//     } catch (err) {
//       setError(err.message);
//       setSuccess(false);
//     }
//   };

//   return (
//     <Box p={4}>
//       <Typography variant="h4" gutterBottom>
//         Loans for Account #{account_id}
//       </Typography>
//       {success && <Alert severity="success">Loan applied successfully</Alert>}
//       {error && <Alert severity="error">{error}</Alert>}

//       <Box component="form" onSubmit={handleSubmit} mb={4}>
//         <Grid container spacing={2}>
//           {[
//             "amount",
//             "interest_rate",
//             "duration_months",
//             "start_date",
//             "type",
//           ].map((field) => (
//             <Grid item xs={12} sm={6} key={field}>
//               <TextField
//                 label={field.replace("_", " ")}
//                 name={field}
//                 type={field === "start_date" ? "date" : "text"}
//                 fullWidth
//                 required
//                 value={form[field]}
//                 onChange={handleChange}
//                 InputLabelProps={field === "start_date" ? { shrink: true } : {}}
//               />
//             </Grid>
//           ))}
//         </Grid>
//         <Button type="submit" variant="contained" sx={{ mt: 2 }}>
//           Apply Loan
//         </Button>
//       </Box>

//       <Typography variant="h5" gutterBottom>
//         Existing Loans
//       </Typography>
//       <Grid container spacing={2}>
//         {loans.map((loan) => (
//           <Grid item xs={12} sm={6} key={loan.id}>
//             <Card>
//               <CardContent>
//                 <Typography variant="subtitle1">Type: {loan.type}</Typography>
//                 <Typography>Amount: ₹{loan.amount}</Typography>
//                 <Typography>Rate: {loan.interest_rate}%</Typography>
//                 <Typography>Duration: {loan.duration_months} months</Typography>
//                 <Typography>Start Date: {loan.start_date}</Typography>
//               </CardContent>
//             </Card>
//           </Grid>
//         ))}
//       </Grid>
//     </Box>
//   );
// };

// export default AccountLoans;
