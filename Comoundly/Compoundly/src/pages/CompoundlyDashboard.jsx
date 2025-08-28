import React, { useState } from "react";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Divider,
  Paper,
  Grid,
  Card,
  CardContent,
  CardHeader,
  LinearProgress,
  styled,
  useTheme,
} from "@mui/material";
import {
  Menu,
  Home,
  AccountBalance,
  Money,
  Calculate,
  ArrowUpward,
  ArrowDownward,
  TrendingUp,
  PieChart,
} from "@mui/icons-material";
import { deepPurple } from "@mui/material/colors";

const drawerWidth = 240;

const DashboardCard = styled(Card)(({ theme }) => ({
  height: "100%",
  display: "flex",
  flexDirection: "column",
  transition: "transform 0.3s, box-shadow 0.3s",
  "&:hover": {
    transform: "translateY(-5px)",
    boxShadow: theme.shadows[8],
  },
}));

const SidebarItem = styled(ListItemButton)(({ theme }) => ({
  borderRadius: theme.shape.borderRadius,
  margin: theme.spacing(0.5, 1),
  "&.Mui-selected": {
    backgroundColor: theme.palette.primary.light,
    color: theme.palette.primary.main,
    "& .MuiListItemIcon-root": {
      color: theme.palette.primary.main,
    },
  },
  "&.Mui-selected:hover": {
    backgroundColor: theme.palette.primary.light,
  },
}));

const CompoundlyDashboard = () => {
  const theme = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState("Home");

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleMenuItemClick = (item) => {
    setSelectedItem(item);
    if (mobileOpen) setMobileOpen(false);
  };

  const navItems = [
    { text: "Home", icon: <Home /> },
    { text: "Lend", icon: <ArrowDownward /> },
    { text: "Borrow", icon: <ArrowUpward /> },
    { text: "Calculator", icon: <Calculate /> },
  ];

  // Mock data for dashboard cards
  const dashboardData = {
    totalBalance: 12450.75,
    lendingPositions: [
      { asset: "USDC", amount: 5000, apy: "3.2%" },
      { asset: "DAI", amount: 3200, apy: "2.8%" },
    ],
    borrowingPositions: [{ asset: "ETH", amount: 1.2, apy: "1.5%" }],
    netAPY: "2.1%",
    healthFactor: 1.8,
  };

  const drawer = (
    <Box sx={{ overflow: "hidden" }}>
      <Toolbar
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 2,
        }}
      >
        <Avatar sx={{ bgcolor: deepPurple[500], mr: 1 }}>C</Avatar>
        <Typography variant="h6" noWrap>
          Compoundly
        </Typography>
      </Toolbar>
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <SidebarItem
              selected={selectedItem === item.text}
              onClick={() => handleMenuItemClick(item.text)}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </SidebarItem>
          </ListItem>
        ))}
      </List>
      <Divider sx={{ my: 1 }} />
      <Box sx={{ p: 2 }}>
        <Typography variant="subtitle2" color="text.secondary">
          Health Factor
        </Typography>
        <LinearProgress
          variant="determinate"
          value={Math.min(dashboardData.healthFactor * 50, 100)}
          color={
            dashboardData.healthFactor > 2
              ? "success"
              : dashboardData.healthFactor > 1.5
              ? "warning"
              : "error"
          }
          sx={{ height: 8, borderRadius: 4, my: 1 }}
        />
        <Typography variant="h6">
          {dashboardData.healthFactor.toFixed(2)}
        </Typography>
      </Box>
    </Box>
  );

  const renderMainContent = () => {
    switch (selectedItem) {
      case "Home":
        return (
          <Box sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom>
              Dashboard Overview
            </Typography>

            <Grid container spacing={3} sx={{ mb: 3 }}>
              <Grid item xs={12} md={6} lg={4}>
                <DashboardCard>
                  <CardHeader
                    title="Total Balance"
                    avatar={
                      <Avatar sx={{ bgcolor: deepPurple[100] }}>
                        <AccountBalance color="primary" />
                      </Avatar>
                    }
                  />
                  <CardContent>
                    <Typography variant="h4">
                      ${dashboardData.totalBalance.toLocaleString()}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 1 }}
                    >
                      Net APY: {dashboardData.netAPY}
                    </Typography>
                  </CardContent>
                </DashboardCard>
              </Grid>

              <Grid item xs={12} md={6} lg={4}>
                <DashboardCard>
                  <CardHeader
                    title="Lending Positions"
                    avatar={
                      <Avatar sx={{ bgcolor: deepPurple[100] }}>
                        <ArrowDownward color="primary" />
                      </Avatar>
                    }
                  />
                  <CardContent>
                    {dashboardData.lendingPositions.map((pos, i) => (
                      <Box key={i} sx={{ mb: 2 }}>
                        <Typography variant="h6">
                          {pos.amount} {pos.asset}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          APY: {pos.apy}
                        </Typography>
                      </Box>
                    ))}
                  </CardContent>
                </DashboardCard>
              </Grid>

              <Grid item xs={12} md={6} lg={4}>
                <DashboardCard>
                  <CardHeader
                    title="Borrowing Positions"
                    avatar={
                      <Avatar sx={{ bgcolor: deepPurple[100] }}>
                        <ArrowUpward color="primary" />
                      </Avatar>
                    }
                  />
                  <CardContent>
                    {dashboardData.borrowingPositions.map((pos, i) => (
                      <Box key={i} sx={{ mb: 2 }}>
                        <Typography variant="h6">
                          {pos.amount} {pos.asset}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          APY: {pos.apy}
                        </Typography>
                      </Box>
                    ))}
                  </CardContent>
                </DashboardCard>
              </Grid>
            </Grid>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <DashboardCard>
                  <CardHeader
                    title="APY Trends"
                    avatar={
                      <Avatar sx={{ bgcolor: deepPurple[100] }}>
                        <TrendingUp color="primary" />
                      </Avatar>
                    }
                  />
                  <CardContent sx={{ height: 300 }}>
                    <Box
                      sx={{
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: "action.hover",
                        borderRadius: 2,
                      }}
                    >
                      <Typography variant="body1" color="text.secondary">
                        APY Chart Placeholder
                      </Typography>
                    </Box>
                  </CardContent>
                </DashboardCard>
              </Grid>

              <Grid item xs={12} md={6}>
                <DashboardCard>
                  <CardHeader
                    title="Portfolio Distribution"
                    avatar={
                      <Avatar sx={{ bgcolor: deepPurple[100] }}>
                        <PieChart color="primary" />
                      </Avatar>
                    }
                  />
                  <CardContent sx={{ height: 300 }}>
                    <Box
                      sx={{
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: "action.hover",
                        borderRadius: 2,
                      }}
                    >
                      <Typography variant="body1" color="text.secondary">
                        Pie Chart Placeholder
                      </Typography>
                    </Box>
                  </CardContent>
                </DashboardCard>
              </Grid>
            </Grid>
          </Box>
        );
      case "Lend":
        return (
          <Box sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom>
              Lend Assets
            </Typography>
            <Paper sx={{ p: 3 }}>
              <Typography>Lending interface would go here</Typography>
            </Paper>
          </Box>
        );
      case "Borrow":
        return (
          <Box sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom>
              Borrow Assets
            </Typography>
            <Paper sx={{ p: 3 }}>
              <Typography>Borrowing interface would go here</Typography>
            </Paper>
          </Box>
        );
      case "Calculator":
        return (
          <Box sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom>
              APY Calculator
            </Typography>
            <Paper sx={{ p: 3 }}>
              <Typography>Calculator interface would go here</Typography>
            </Paper>
          </Box>
        );
      default:
        return null;
    }
  };

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: "none" } }}
          >
            <Menu />
          </IconButton>
          <Typography variant="h6" noWrap component="div">
            {selectedItem}
          </Typography>
        </Toolbar>
      </AppBar>
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              borderRight: "none",
              background: theme.palette.background.default,
            },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              borderRight: "none",
              background: theme.palette.background.default,
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          minHeight: "100vh",
          backgroundColor: theme.palette.grey[50],
        }}
      >
        <Toolbar />
        {renderMainContent()}
      </Box>
    </Box>
  );
};

export default CompoundlyDashboard;
