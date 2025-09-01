// src/theme.ts
import { createTheme } from '@mui/material/styles';
import { red, deepPurple, teal } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: deepPurple[500],
      contrastText: '#fff',
    },
    secondary: {
      main: teal[300],
      contrastText: '#000',
    },
    error: {
      main: red.A400,
    },
    background: {
      default: '#121212',   // page background
      paper:   '#1d1d1d',   // cards, drawers, dialogs
    },
    text: {
      primary: '#e0e0e0',
      secondary: '#b0b0b0',
    },
  },
  typography: {
    fontFamily: `'Inter', sans-serif`,
    h1: { fontSize: '3rem', fontWeight: 700 },
    h2: { fontSize: '2.5rem', fontWeight: 600 },
    h3: { fontSize: '2rem', fontWeight: 500 },
    body1: { fontSize: '1rem', lineHeight: 1.6 },
    body2: { fontSize: '0.875rem', lineHeight: 1.5 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '12px 24px',
        }
      }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          backgroundColor: '#1e1e1e',
          borderRadius: 6,
        }
      }
    }
  }
});

export default theme;
