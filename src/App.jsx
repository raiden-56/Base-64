import { useState } from "react";
import {
  Container,
  Box,
  Tabs,
  Tab,
  TextField,
  Button,
  Paper,
  Typography,
  Snackbar,
  Alert,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import "./App.css";

function App() {
  const [tabValue, setTabValue] = useState(0);
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    setInputText("");
    setOutputText("");
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputText(value);

    try {
      if (tabValue === 0) {
        // Encrypt (text to base64)
        const encoded = btoa(unescape(encodeURIComponent(value)));
        setOutputText(encoded);
      } else {
        // Decrypt (base64 to text)
        const decoded = decodeURIComponent(escape(atob(value)));
        setOutputText(decoded);
      }
    } catch (error) {
      setOutputText("Invalid input");
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(outputText);
      setSnackbarOpen(true);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        width: "100%",
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
        <Paper
          elevation={3}
          sx={{ p: { xs: 2, sm: 3, md: 4 }, borderRadius: 2 }}
        >
          <Typography
            variant="h4"
            align="center"
            gutterBottom
            sx={{ fontSize: { xs: "1.75rem", sm: "2.125rem" } }}
          >
            Base64 Converter
          </Typography>

          <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 3 }}>
            <Tabs value={tabValue} onChange={handleTabChange} centered>
              <Tab label="Encrypt" />
              <Tab label="Decrypt" />
            </Tabs>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: 2,
            }}
          >
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <TextField
                label={
                  tabValue === 0
                    ? "Enter text to encrypt"
                    : "Enter base64 to decrypt"
                }
                multiline
                rows={10}
                variant="outlined"
                fullWidth
                value={inputText}
                onChange={handleInputChange}
                placeholder={
                  tabValue === 0
                    ? "Type your text here..."
                    : "Paste base64 here..."
                }
              />
            </Box>

            <Box
              sx={{
                flex: 1,
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}
            >
              <TextField
                label="Result"
                multiline
                rows={10}
                variant="outlined"
                fullWidth
                value={outputText}
                InputProps={{
                  readOnly: true,
                }}
              />

              <Button
                variant="contained"
                startIcon={<ContentCopyIcon />}
                onClick={handleCopy}
                disabled={!outputText || outputText === "Invalid input"}
                fullWidth
              >
                Copy Result
              </Button>
            </Box>
          </Box>
        </Paper>
      </Container>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity="success"
          sx={{ width: "100%" }}
        >
          Text copied!
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default App;
