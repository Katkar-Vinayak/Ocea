import { AppBar, Toolbar, Typography, Button, Container, Box } from '@mui/material';
import { Outlet, useNavigate } from 'react-router-dom';

export default function Layout() {
  const navigate = useNavigate();

  return (
    <>
      <AppBar position="static" sx={{ borderBottom: '1px solid #e6eaf2', bgcolor: 'background.paper' }}>
        <Toolbar sx={{ gap: 1 }}>
          <Typography variant="h6" sx={{ flexGrow: 1, color: 'text.primary' }}>
            Project Sentinel
          </Typography>
          <Button variant="text" onClick={() => navigate('/')}>Dashboard</Button>
          <Button variant="contained" onClick={() => navigate('/report')}>Report Hazard</Button>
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
