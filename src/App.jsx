import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

import { defaultTheme as theme } from './styles/themes';
import { AppShell } from './components/navigation/AppShell';
import { LandingPage } from './pages/LandingPage';
import { AboutPage } from './pages/AboutPage';
import { LandingFooter } from './sections/landing';
import { landingFooterContact } from './data/landing';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <AppShell
          isHeaderTransparent
          isHeaderSticky={false}
          hasHeaderBorder={false}
          footer={<LandingFooter contactInfo={landingFooterContact} />}
        >
          <Routes>
            <Route index element={<LandingPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </AppShell>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
