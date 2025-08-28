import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CircularProgress,
  Grid,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../../config";

const AccountsList = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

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
        setAccounts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAccounts();
  }, []);

  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        Accounts
      </Typography>
      {loading ? (
        <CircularProgress />
      ) : (
        <Grid container spacing={3}>
          {accounts.map((account) => (
            <Grid item xs={12} md={6} key={account.id}>
              <Card>
                <CardContent>
                  <Typography variant="h6">{account.name}</Typography>
                  <Typography variant="body2">
                    Account #: {account.accountNumber}
                  </Typography>
                  <Typography variant="body2">
                    Type: {account.account_type}
                  </Typography>
                  <Typography variant="body2">
                    Balance: ₹{account.balance.toFixed(2)}
                  </Typography>
                  <Button
                    onClick={() => navigate(`/accounts/${account.id}/loans`)}
                  >
                    View Loans
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default AccountsList;
