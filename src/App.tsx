import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import { HostProvider } from "./context/HostContext";
import HostListView from "./components/HostListView";
import HostDetailView from "./components/HostDetailView";

const theme = createTheme({
  palette: {
    primary: {
      main: "#2563eb",
    },
    secondary: {
      main: "#10b981",
    },
    warning: {
      main: "#f59e0b",
    },
    background: {
      default: "#f9fafb",
    },
  },
  typography: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif',
  },
});

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <HostProvider>
          <Routes>
            <Route path="/" element={<HostListView />} />
            <Route path="/hosts/:groupId" element={<HostDetailView />} />
          </Routes>
        </HostProvider>
      </Router>
    </ThemeProvider>
  );
};

export default App;
