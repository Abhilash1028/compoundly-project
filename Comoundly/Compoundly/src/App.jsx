import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";

import LoginCard from "./pages/LoginCard";
import RegisterCard from "./pages/RegisterCard";
import DashboardLayout from "./pages/components/DashboardLayout";
import HomePage from "./pages/components/HomePage";
import AccountsList from "./pages/components/AccountsList";
import CreateAccountForm from "./pages/components/CreateAccountForm";
import AccountLoans from "./pages/components/AccountLoans";
import LendPage from "./pages/LendPage";
import BorrowPage from "./pages/BorrowPage";
import Calculator from "./pages/Calculator";

// Simple auth check (replace with real state management)
const isAuthenticated = () =>
  !!localStorage.getItem("authToken") || !!sessionStorage.getItem("authToken");

// Protect routes for authenticated users only
const ProtectedRoute = () =>
  isAuthenticated() ? <Outlet /> : <Navigate to="/login" replace />;

// Redirect logged-in users away from login/register
const PublicRoute = ({ children }) =>
  isAuthenticated() ? <Navigate to="/dashboard" replace /> : children;

function App() {
  return (
    <Router>
      <Routes>
        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Public routes */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginCard />
            </PublicRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicRoute>
              <RegisterCard />
            </PublicRoute>
          }
        />

        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<HomePage />} />
            <Route path="lend" element={<LendPage />} />
            <Route path="borrow" element={<BorrowPage />} />
            <Route path="calculator" element={<Calculator />} />
          </Route>
          <Route path="/accounts" element={<AccountsList />} />
          <Route path="/accounts/create" element={<CreateAccountForm />} />
          <Route
            path="/accounts/:account_id/loans"
            element={<AccountLoans />}
          />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

// // import React from "react";
// // import {
// //   BrowserRouter as Router,
// //   Routes,
// //   Route,
// //   Navigate,
// //   Outlet,
// // } from "react-router-dom";

// // import LoginCard from "./pages/LoginCard";
// // import RegisterCard from "./pages/RegisterCard";
// // import DashboardLayout from "./pages/components/DashboardLayout";

// // import HomePage from "./pages/components/HomePage";
// // import AccountsList from "./pages/components/AccountsList";
// // import CreateAccountForm from "./pages/components/CreateAccountForm";
// // import AccountLoans from "./pages/components/AccountLoans";

// // import LendPage from "./pages/LendPage";
// // import BorrowPage from "./pages/BorrowPage";
// // import Calculator from "./pages/Calculator";

// // // 🔐 Auth utility
// // const isAuthenticated = () => {
// //   return (
// //     !!localStorage.getItem("authToken") || !!sessionStorage.getItem("authToken")
// //   );
// // };

// // // 🔒 Protected route
// // const ProtectedRoute = () => {
// //   return isAuthenticated() ? <Outlet /> : <Navigate to="/login" replace />;
// // };

// // // 🚫 Redirect logged-in users away from login/register
// // const PublicRoute = ({ children }) => {
// //   return isAuthenticated() ? <Navigate to="/home" replace /> : children;
// // };

// // function App() {
// //   return (
// //     <Router>
// //       <Routes>
// //         {/* Default redirect */}
// //         <Route path="/" element={<Navigate to="/login" replace />} />

// //         {/* Public routes */}
// //         <Route
// //           path="/login"
// //           element={
// //             <PublicRoute>
// //               <LoginCard />
// //             </PublicRoute>
// //           }
// //         />
// //         <Route
// //           path="/register"
// //           element={
// //             <PublicRoute>
// //               <RegisterCard />
// //             </PublicRoute>
// //           }
// //         />

// //         {/* Protected routes */}
// //         <Route element={<ProtectedRoute />}>
// //           {/* Dashboard Layout with nested routes */}
// //           <Route path="/home" element={<DashboardLayout />}>
// //             <Route index element={<HomePage />} />
// //             <Route path="lend" element={<LendPage />} />
// //             <Route path="borrow" element={<BorrowPage />} />
// //             <Route path="calculator" element={<Calculator />} />
// //             <Route path="accounts" element={<AccountsList />} />
// //             <Route path="accounts/create" element={<CreateAccountForm />} />
// //             <Route
// //               path="accounts/:account_id/loans"
// //               element={<AccountLoans />}
// //             />
// //           </Route>
// //         </Route>
// //       </Routes>
// //     </Router>
// //   );
// // }

// // export default App;

// // import React from "react";
// // import {
// //   BrowserRouter as Router,
// //   Routes,
// //   Route,
// //   Navigate,
// //   Outlet,
// // } from "react-router-dom";
// // import LoginCard from "./pages/LoginCard";
// // import RegisterCard from "./pages/RegisterCard";
// // import DashboardLayout from "./pages/components/DashboardLayout";

// // import HomePage from "./pages/components/HomePage";
// // import AccountsList from "./pages/components/AccountsList";
// // import CreateAccountForm from "./pages/components/CreateAccountForm";
// // import AccountLoans from "./pages/components/AccountLoans";

// // import LendPage from "./pages/LendPage";
// // import BorrowPage from "./pages/BorrowPage";
// // import Calculator from "./pages/Calculator";

// // // Simple auth check (replace with real state management)
// // const isAuthenticated = () => {
// //   return !!localStorage.getItem("authToken"); // returns true if token exists
// // };

// // const ProtectedRoute = () => {
// //   return isAuthenticated() ? <Outlet /> : <Navigate to="/login" replace />;
// // };

// // function App() {
// //   return (
// //     <Router>
// //       <Routes>
// //         {/* Default redirect */}
// //         <Route path="/" element={<Navigate to="/login" replace />} />

// //         {/* Public routes */}
// //         <Route path="/login" element={<LoginCard />} />
// //         <Route path="/register" element={<RegisterCard />} />

// //         {/* Protected routes */}
// //         <Route element={<ProtectedRoute />}>
// //           <Route path="/home" element={<DashboardLayout />}>
// //             <Route index element={<HomePage />} />
// //             <Route path="lend" element={<LendPage />} />
// //             <Route path="borrow" element={<BorrowPage />} />
// //             <Route path="calculator" element={<Calculator />} />
// //           </Route>

// //           <Route path="/accounts" element={<AccountsList />} />
// //           <Route path="/accounts/create" element={<CreateAccountForm />} />
// //           <Route
// //             path="/accounts/:account_id/loans"
// //             element={<AccountLoans />}
// //           />
// //         </Route>
// //       </Routes>
// //     </Router>
// //   );
// // }

// // export default App;

// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import LoginCard from "../src/pages/LoginCard";
// import RegisterCard from "./pages/RegisterCard";
// import DashboardLayout from "./pages/components/DashboardLayout";

// import HomePage from "./pages/components/HomePage";
// import { Navigate, Outlet } from "react-router-dom";

// import AccountsList from "./pages/components/AccountsList";
// import CreateAccountForm from "./pages/components/CreateAccountForm";
// import AccountLoans from "./pages/components/AccountLoans";

// import LendPage from "./pages/LendPage"; // create this file later
// import BorrowPage from "./pages/BorrowPage"; // create this file later
// import Calculator from "./pages/Calculator"; // your interest calculator

// const ProtectedRoute = ({ isAuthenticated }) => {
//   if (!isAuthenticated) {
//     return <Navigate to="/" replace />;
//   }
//   return <Outlet />;
// };
// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/login" element={<LoginCard />} />
//         <Route path="/register" element={<RegisterCard />} />

//         <Route path="/" element={<LoginCard />} />

//         <Route path="/dashboard" element={<DashboardLayout />}>
//           <Route index element={<HomePage />} />
//           <Route path="lend" element={<LendPage />} />
//           <Route path="borrow" element={<BorrowPage />} />
//           <Route path="calculator" element={<Calculator />} />
//         </Route>

//         <Route path="/accounts" element={<AccountsList />} />
//         <Route path="/accounts/create" element={<CreateAccountForm />} />
//         <Route path="/accounts/:account_id/loans" element={<AccountLoans />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
