import { AppProps } from 'next/app';  // Import the AppProps type
import Layout from '../components/Layout';  // Assuming you have Layout component
import { CssBaseline, ThemeProvider } from '@mui/material';
import '../styles/globals.css'; // Import the global styles
import theme from '../src/theme';
import Modal from 'react-modal';

if (typeof window !== 'undefined') {
  Modal.setAppElement('#__next');
}

function MyApp({ Component, pageProps }: AppProps) {  // Specify types for Component and pageProps
  return (
        <ThemeProvider theme={theme}>
    <Layout>
    <CssBaseline />
      <Component {...pageProps} />
    </Layout>
        </ThemeProvider>

  );
}

export default MyApp;
