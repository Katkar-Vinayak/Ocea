import { createTheme } from '@mui/material/styles';

// Professional, accessible palette with calm blues and neutrals
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#1565c0' }, // blue 800
    secondary: { main: '#2e7d32' }, // green 800
    background: {
      default: '#f6f8fb',
      paper: '#ffffff',
    },
    text: {
      primary: '#1a1f36',
      secondary: '#47536b',
    },
  },
  shape: {
    borderRadius: 10,
  },
  typography: {
    fontFamily: ['Inter', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'].join(','),
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
      defaultProps: {
        elevation: 0,
        color: 'inherit',
      },
    },
    MuiContainer: {
      defaultProps: {
        maxWidth: 'lg',
      },
    },
    MuiPaper: {
      defaultProps: {
        elevation: 1,
      },
      styleOverrides: {
        root: {
          border: '1px solid #e6eaf2',
        },
      },
    },
  },
});

export default theme;
