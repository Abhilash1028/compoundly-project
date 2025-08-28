import React from "react";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  CssBaseline,
  Divider,
  ListItemButton,
  Avatar,
  useTheme,
  styled,
} from "@mui/material";
import { Home, TrendingUp, TrendingDown, Calculate } from "@mui/icons-material";
import { useNavigate, Outlet, useLocation } from "react-router-dom";

const drawerWidth = 240;

const navItems = [
  { label: "Home", icon: <Home />, path: "/dashboard" },
  { label: "Lend", icon: <TrendingUp />, path: "/dashboard/lend" },
  { label: "Borrow", icon: <TrendingDown />, path: "/dashboard/borrow" },
  { label: "Calculator", icon: <Calculate />, path: "/dashboard/calculator" },
];

const StyledListItemButton = styled(ListItemButton)(({ theme }) => ({
  "&.Mui-selected": {
    backgroundColor: theme.palette.primary.light,
    "&:hover": {
      backgroundColor: theme.palette.primary.light,
    },
  },
  "&:hover": {
    backgroundColor: theme.palette.primary.light + "33", // 20% opacity
  },
}));

const DashboardLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
            background: theme.palette.primary.main,
            color: theme.palette.primary.contrastText,
          },
        }}
      >
        <Toolbar sx={{ justifyContent: "center", py: 3 }}>
          <Avatar
            sx={{
              bgcolor: "white",
              color: theme.palette.primary.main,
              mr: 2,
              fontWeight: "bold",
            }}
          >
            C
          </Avatar>
          <Typography variant="h6" fontWeight="bold">
            Compoundly
          </Typography>
        </Toolbar>
        <Divider sx={{ borderColor: "rgba(255,255,255,0.1)" }} />
        <List>
          {navItems.map((item) => (
            <ListItem key={item.label} disablePadding>
              <StyledListItemButton
                selected={location.pathname === item.path}
                onClick={() => navigate(item.path)}
                sx={{
                  py: 1.5,
                  px: 3,
                }}
              >
                <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{ fontWeight: "medium" }}
                />
              </StyledListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* Main content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 4,
          width: `calc(100% - ${drawerWidth}px)`,
          minHeight: "100vh",
          backgroundColor: theme.palette.grey[50],
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default DashboardLayout;
