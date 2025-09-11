import { Box, Paper, Typography } from '@mui/material';
import ReportForm from '../components/ReportForm';

export default function ReportPage() {
  return (
    <Box sx={{ display: 'grid', gap: 2 }}>
      <Box>
        <Typography variant="h5">Report a Hazard</Typography>
        <Typography variant="body2" color="text.secondary">Help others by sharing what you see.</Typography>
      </Box>
      <Paper sx={{ p: 2 }}>
        <ReportForm />
      </Paper>
    </Box>
  );
}
