import { Paper, Box, Typography } from '@mui/material';
import DashboardMap from '../components/DashboardMap';

export default function DashboardPage() {
  return (
    <Box sx={{ display: 'grid', gap: 2 }}>
      <Box>
        <Typography variant="h5">Hazard Dashboard</Typography>
        <Typography variant="body2" color="text.secondary">Browse community reports on the map.</Typography>
      </Box>
      <Paper sx={{ p: 2 }}>
        <DashboardMap />
      </Paper>
    </Box>
  );
}
