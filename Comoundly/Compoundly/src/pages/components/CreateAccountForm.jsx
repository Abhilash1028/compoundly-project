import React, { useState } from "react";
import {
  TextField,
  Button,
  Box,
  Typography,
  Alert,
  DialogActions,
} from "@mui/material";
import API_BASE_URL from "../../config";

const CreateAccountForm = ({ onSuccess, embedded = false }) => {
  const [form, setForm] = useState({
    name: "",
    aadhar: "",
    dob: "",
    address: "",
    accountNumber: "",
    account_type: "",
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token =
      localStorage.getItem("authToken") || sessionStorage.getItem("authToken");

    try {
      const res = await fetch(`${API_BASE_URL}/accounts/`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to create account");

      setSuccess(true);
      setError("");
      setForm({
        name: "",
        aadhar: "",
        dob: "",
        address: "",
        accountNumber: "",
        account_type: "",
      });

      // Call the success handler with the new account data
      if (onSuccess) {
        onSuccess(form);
      }
    } catch (err) {
      setError(err.message);
      setSuccess(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          Account created successfully!
        </Alert>
      )}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      {!embedded && (
        <Typography variant="h5" gutterBottom>
          Create New Account
        </Typography>
      )}
      <Box
        bgcolor={embedded ? "transparent" : "background.paper"}
        p={embedded ? 0 : 4}
        borderRadius={2}
        boxShadow={embedded ? "none" : 3}
      >
        {[
          "name",
          "aadhar",
          "dob",
          "address",
          "accountNumber",
          "account_type",
        ].map((field) => (
          <TextField
            padding={2}
            key={field}
            label={field.replace("_", " ")}
            name={field}
            type={
              field === "dob"
                ? "date"
                : "text" ||
                  (field === "aadhar" ? "number" : "text") ||
                  (field === "accountNumber" ? "number" : "text")
            }
            margin="normal"
            fullWidth={embedded}
            value={form[field]}
            onChange={handleChange}
            InputLabelProps={field === "dob" ? { shrink: true } : {}}
            required
            sx={{ gridColumn: field === "address" ? "span 2" : "auto" }}
          />
        ))}
      </Box>

      {embedded ? (
        <DialogActions sx={{ mt: 2 }}>
          <Button onClick={() => onSuccess(null)}>Cancel</Button>
          <Button type="submit" variant="contained" color="primary">
            Create Account
          </Button>
        </DialogActions>
      ) : (
        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          Create Account
        </Button>
      )}
    </Box>
  );
};

export default CreateAccountForm;

// import React, { useState } from "react";
// import {
//   TextField,
//   Button,
//   Box,
//   Typography,
//   Paper,
//   Alert,
// } from "@mui/material";
// import API_BASE_URL from "../../config";

// const CreateAccountForm = () => {
//   const [form, setForm] = useState({
//     name: "",
//     aadhar: "",
//     dob: "",
//     address: "",
//     accountNumber: "",
//     account_type: "",
//   });
//   const [success, setSuccess] = useState(false);
//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const token =
//       localStorage.getItem("authToken") || sessionStorage.getItem("authToken");

//     try {
//       const res = await fetch(`${API_BASE_URL}/accounts/`, {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${token}`,
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(form),
//       });

//       if (!res.ok) throw new Error("Failed to create account");

//       setSuccess(true);
//       setError("");
//       setForm({
//         name: "",
//         aadhar: "",
//         dob: "",
//         address: "",
//         accountNumber: "",
//         account_type: "",
//       });
//     } catch (err) {
//       setError(err.message);
//       setSuccess(false);
//     }
//   };

//   return (
//     <Paper sx={{ p: 4 }}>
//       <Typography variant="h5" gutterBottom>
//         Create New Account
//       </Typography>
//       {success && (
//         <Alert severity="success">Account created successfully!</Alert>
//       )}
//       {error && <Alert severity="error">{error}</Alert>}
//       <Box component="form" onSubmit={handleSubmit} mt={2}>
//         {[
//           "name",
//           "aadhar",
//           "dob",
//           "address",
//           "accountNumber",
//           "account_type",
//         ].map((field) => (
//           <TextField
//             key={field}
//             label={field.replace("_", " ")}
//             name={field}
//             type={field === "dob" ? "date" : "text"}
//             fullWidth
//             margin="normal"
//             value={form[field]}
//             onChange={handleChange}
//             InputLabelProps={field === "dob" ? { shrink: true } : {}}
//             required
//           />
//         ))}
//         <Button type="submit" variant="contained">
//           Create Account
//         </Button>
//       </Box>
//     </Paper>
//   );
// };

// export default CreateAccountForm;
