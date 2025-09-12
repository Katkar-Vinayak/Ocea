import { AppBar, Toolbar, Typography, Button, Container, Box } from '@mui/material';
import { Outlet, useNavigate } from 'react-router-dom';

export default function Layout() {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};

  const handleDashboard = () => {
    switch (currentUser.role) {
      case "Citizen":
        navigate("/citizen");
        break;
      case "Fisherman":
        navigate("/fisherman");
        break;
      case "Volunteer":
        navigate("/volunteer");
        break;
      case "Official":
        navigate("/official");
        break;
      default:
        navigate("/login");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  return (
    <>
      <AppBar position="static" sx={{ borderBottom: '1px solid #e6eaf2', bgcolor: 'background.paper' }}>
        <Toolbar sx={{ gap: 1 }}>
          <Typography variant="h6" sx={{ flexGrow: 1, color: 'text.primary' }}>
            Project Sentinel
          </Typography>
          <Button variant="text" onClick={handleDashboard}>Dashboard</Button>
          <Button variant="contained" onClick={() => navigate('/report')}>Report Hazard</Button>
          <Button variant="outlined" color="error" onClick={handleLogout}>Logout</Button>
        </Toolbar>
      </AppBar>
      <Box sx={{ bgcolor: 'background.default', py: 3 }}>
        <Container>
          <Outlet />
        </Container>
      </Box>
    </>
  );
}
