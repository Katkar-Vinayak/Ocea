import { useState } from 'react';
import axios from 'axios';
import { TextField, Button, Box, Typography, CircularProgress, Dialog, DialogTitle, DialogContent, DialogActions, Paper, Stack } from '@mui/material';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

export default function ReportForm() {
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [dupDialogOpen, setDupDialogOpen] = useState(false);
  const [nearbyReport, setNearbyReport] = useState(null);

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setMessage('Geolocation is not supported by your browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        setLatitude(String(lat));
        setLongitude(String(lng));
      },
      (err) => {
        setMessage(`Failed to get location: ${err.message}`);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');
    try {
      // 1) Duplicate check first
      const nearby = await axios.get(`${API_BASE}/api/reports/nearby`, {
        params: { lat: latitude, lon: longitude },
      });
      const candidates = Array.isArray(nearby.data) ? nearby.data : [];
      if (candidates.length > 0) {
        // Show dialog with the first nearby report
        setNearbyReport(candidates[0]);
        setDupDialogOpen(true);
        return; // pause submission until user chooses
      }

      // 2) No duplicates -> proceed with original create flow
      const formData = new FormData();
      formData.append('latitude', latitude);
      formData.append('longitude', longitude);
      if (description) formData.append('description', description);
      if (imageFile) formData.append('image', imageFile);

      const res = await axios.post(`${API_BASE}/api/reports/`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMessage(`Report submitted successfully. ID: ${res.data.id}`);
    } catch (error) {
      const detail = error?.response?.data || error.message;
      setMessage(`Failed to submit report: ${JSON.stringify(detail)}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpvoteExisting = async () => {
    if (!nearbyReport) return;
    setIsLoading(true);
    try {
      const res = await axios.post(`${API_BASE}/api/reports/${nearbyReport.id}/upvote`);
      setMessage(`Upvoted report #${res.data.id}. Total upvotes: ${res.data.upvotes}`);
      setDupDialogOpen(false);
      setNearbyReport(null);
    } catch (error) {
      const detail = error?.response?.data || error.message;
      setMessage(`Failed to upvote: ${JSON.stringify(detail)}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateAnyway = async () => {
    setDupDialogOpen(false);
    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append('latitude', latitude);
      formData.append('longitude', longitude);
      if (description) formData.append('description', description);
      if (imageFile) formData.append('image', imageFile);
      const res = await axios.post(`${API_BASE}/api/reports/`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMessage(`Report submitted successfully. ID: ${res.data.id}`);
      setNearbyReport(null);
    } catch (error) {
      const detail = error?.response?.data || error.message;
      setMessage(`Failed to submit report: ${JSON.stringify(detail)}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Containered>
      <Paper component="form" onSubmit={handleSubmit} sx={{ p: 3, maxWidth: 640, mx: 'auto' }}>
        <Stack spacing={2}>
          <Box>
            <Typography variant="h5">Submit New Hazard Report</Typography>
            <Typography variant="body2" color="text.secondary">
              Share a brief description and optional photo. Enable location for accuracy.
            </Typography>
          </Box>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              label="Latitude"
              type="number"
              value={latitude}
              onChange={(e) => setLatitude(e.target.value)}
              inputProps={{ step: 'any' }}
              required
              fullWidth
              helperText="e.g., 17.4359"
            />
            <TextField
              label="Longitude"
              type="number"
              value={longitude}
              onChange={(e) => setLongitude(e.target.value)}
              inputProps={{ step: 'any' }}
              required
              fullWidth
              helperText="e.g., 78.4400"
            />
          </Stack>

          <Box>
            <Button
              variant="outlined"
              onClick={handleGetLocation}
              type="button"
              size="small"
            >
              Use my current location
            </Button>
          </Box>

          <Box>
            <Button component="label" variant="outlined">
              {imageFile ? 'Change Image' : 'Upload Image'}
              <input hidden type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} />
            </Button>
            {imageFile && (
              <Typography variant="caption" sx={{ ml: 1 }} color="text.secondary">
                {imageFile.name}
              </Typography>
            )}
          </Box>

          <TextField
            label="Description"
            multiline
            minRows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            placeholder="What happened? Any visible hazards?"
          />

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
            <Button variant="contained" type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <CircularProgress size={18} sx={{ mr: 1 }} /> Submitting...
                </>
              ) : (
                'Submit Report'
              )}
            </Button>
          </Box>

          {message && (
            <Typography variant="body2" color={message.startsWith('Failed') ? 'error' : 'success.main'}>
              {message}
            </Typography>
          )}
        </Stack>
      </Paper>

      <Dialog open={dupDialogOpen} onClose={() => setDupDialogOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Possible Duplicate Found</DialogTitle>
        <DialogContent>
          {nearbyReport ? (
            <>
              <Typography variant="body1" sx={{ mb: 1 }}>
                A similar hazard has already been reported nearby:
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                Description: {nearbyReport.description || 'No description'}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Report ID: {nearbyReport.id} • Upvotes: {nearbyReport.upvotes}
              </Typography>
            </>
          ) : null}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpvoteExisting} variant="contained" disabled={isLoading}>
            Upvote Existing
          </Button>
          <Button onClick={handleCreateAnyway} variant="outlined" disabled={isLoading}>
            Create New Report Anyway
          </Button>
        </DialogActions>
      </Dialog>
    </Containered>
  );
}

// Lightweight wrapper to provide vertical breathing room on the page
function Containered({ children }) {
  return <Box sx={{ py: 2 }}>{children}</Box>;
}
