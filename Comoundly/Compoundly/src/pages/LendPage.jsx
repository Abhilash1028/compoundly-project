import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CircularProgress,
  Grid,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Avatar,
  Divider,
  IconButton,
  Tooltip,
  useTheme,
  styled,
} from "@mui/material";
import {
  AccountBalance,
  MonetizationOn,
  ArrowForward,
  Person,
  CreditCard,
  AccountBalanceWallet,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../config";

const StatusChip = styled(Chip)(({ theme }) => ({
  fontWeight: 600,
  fontSize: "0.75rem",
  padding: theme.spacing(0.5),
}));

const AccountsList = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const navigate = useNavigate();
  const theme = useTheme();

  useEffect(() => {
    const fetchAccounts = async () => {
      const token =
        localStorage.getItem("authToken") ||
        sessionStorage.getItem("authToken");
      try {
        const res = await fetch(`${API_BASE_URL}/accounts/`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        console.log("Fetched accounts:", data);
        setAccounts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAccounts();
  }, []);

  const getAccountIcon = (type) => {
    switch (type.toLowerCase()) {
      case "savings":
        return <AccountBalanceWallet color="primary" />;
      case "current":
        return <CreditCard color="secondary" />;
      default:
        return <AccountBalance color="info" />;
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      {/* Summary Cards */}
      {accounts.length > 0 && (
        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid item xs={12} md={4}>
            <Card sx={{ bgcolor: theme.palette.primary.light, color: "white" }}>
              <CardContent>
                <Typography variant="subtitle2">Total Accounts</Typography>
                <Typography variant="h4">{accounts.length}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card
              sx={{ bgcolor: theme.palette.secondary.light, color: "white" }}
            >
              <CardContent>
                <Typography variant="subtitle2">Total Balance</Typography>
                <Typography variant="h4">
                  ₹
                  {accounts
                    .reduce((sum, acc) => sum + (acc.balance || 0), 0)
                    .toFixed(2)}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ bgcolor: theme.palette.info.light, color: "white" }}>
              <CardContent>
                <Typography variant="subtitle2">Active Loans</Typography>
                <Typography variant="h4">
                  {accounts.reduce(
                    (sum, acc) => sum + (acc.loan_count || 0),
                    0
                  )}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
        }}
      >
        <Typography variant="h4" fontWeight={700}>
          Lending Accounts
        </Typography>
        <Button
          variant="contained"
          startIcon={<Person />}
          onClick={() => navigate("/accounts/create")}
        >
          New Account
        </Button>
      </Box>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <CircularProgress size={60} />
        </Box>
      ) : (
        <Paper elevation={3} sx={{ borderRadius: 4, overflow: "hidden" }}>
          <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: theme.palette.grey[100] }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Account</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Type</TableCell>
                  <TableCell sx={{ fontWeight: 700 }} align="right">
                    Balance
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 700 }} align="center">
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {accounts.map((account) => (
                  <TableRow
                    key={account.id}
                    hover
                    sx={{ "&:last-child td": { border: 0 } }}
                  >
                    <TableCell>
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        <Avatar
                          sx={{ bgcolor: theme.palette.grey[200], mr: 2 }}
                        >
                          {getAccountIcon(account.account_type)}
                        </Avatar>
                        <Box>
                          <Typography fontWeight={600}>
                            {account.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            #{account.accountNumber}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={account.account_type}
                        variant="outlined"
                        sx={{ textTransform: "capitalize" }}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body1" fontWeight={600}>
                        ₹{account.balance?.toFixed(2) || "0.00"}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <StatusChip
                        label="Active"
                        color="success"
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title="View loans">
                        <IconButton
                          onClick={() =>
                            navigate(`/accounts/${account.id}/loans`)
                          }
                          sx={{ color: theme.palette.primary.main }}
                        >
                          <ArrowForward />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {accounts.length === 0 && (
            <Box sx={{ p: 4, textAlign: "center" }}>
              <MonetizationOn
                sx={{ fontSize: 60, color: theme.palette.grey[400], mb: 2 }}
              />
              <Typography variant="h6" color="text.secondary">
                No accounts found
              </Typography>
              <Button
                variant="outlined"
                sx={{ mt: 2 }}
                onClick={() => navigate("/accounts/c reate")}
              >
                Create New Account
              </Button>
            </Box>
          )}
        </Paper>
      )}
    </Box>
  );
};

export default AccountsList;

// import React, { useState } from "react";
// import {
//   Box,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Typography,
// } from "@mui/material";
// import CreateAccountForm from "./components/CreateAccountForm";

// export default function LendPage() {
//   const [openDialog, setOpenDialog] = useState(false);
//   const [assets, setAssets] = useState([]);
//   const [success, setSuccess] = useState(false);

//   const handleOpenDialog = () => {
//     setOpenDialog(true);
//   };

//   const handleCloseDialog = () => {
//     setOpenDialog(false);
//     setSuccess(false);
//   };

//   const handleAccountCreated = (newAccount) => {
//     // Add the new account to the assets list
//     setAssets([
//       ...assets,
//       {
//         name: newAccount.name,
//         aadhar: newAccount.aadhar,
//         accountNumber: newAccount.accountNumber,
//         accountType: newAccount.account_type,
//         // Add other fields as needed
//       },
//     ]);
//     setSuccess(true);
//     setTimeout(() => {
//       handleCloseDialog();
//     }, 1500);
//   };

//   return (
//     <Box sx={{ p: 4 }}>
//       <Box sx={{ textAlign: "center", mt: 4 }}>
//         <Button variant="contained" color="primary" onClick={handleOpenDialog}>
//           Add New Asset
//         </Button>
//       </Box>

//       <TableContainer component={Paper} sx={{ mt: 4 }}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>Name</TableCell>
//               <TableCell>Aadhar</TableCell>
//               <TableCell>Account Number</TableCell>
//               <TableCell>Account Type</TableCell>
//               <TableCell align="right">Actions</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {assets.length > 0 ? (
//               assets.map((asset, index) => (
//                 <TableRow key={index}>
//                   <TableCell>{asset.name}</TableCell>
//                   <TableCell>{asset.aadhar}</TableCell>
//                   <TableCell>{asset.accountNumber}</TableCell>
//                   <TableCell>{asset.accountType}</TableCell>
//                   <TableCell align="right">
//                     <Button variant="outlined" color="secondary">
//                       View Details
//                     </Button>
//                   </TableCell>
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableCell colSpan={5} align="center">
//                   No assets added yet
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* Dialog for Create Account Form */}
//       <Dialog
//         open={openDialog}
//         onClose={handleCloseDialog}
//         maxWidth="md"
//         fullWidth
//       >
//         <DialogTitle>Create New Account for Asset</DialogTitle>
//         <DialogContent>
//           <Box sx={{ p: 2 }}>
//             <CreateAccountForm
//               onSuccess={handleAccountCreated}
//               embedded={true}
//             />
//           </Box>
//         </DialogContent>
//       </Dialog>
//     </Box>
//   );
// }
