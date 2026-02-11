import { useState } from "react";
import axios from "axios";

import {
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Stack
} from "@mui/material";

const API = "http://localhost:3001/api/consent";

export default function App() {
  const [id, setId] = useState("");
  const [user, setUser] = useState("");
  const [purpose, setPurpose] = useState("");
  const [output, setOutput] = useState("");

  const grant = async () => {
    const r = await axios.post(`${API}/grant`, { id, user, purpose });
    setOutput(JSON.stringify(r.data, null, 2));
  };

  const revoke = async () => {
    const r = await axios.post(`${API}/revoke/${id}`);
    setOutput(JSON.stringify(r.data, null, 2));
  };

  const query = async () => {
    const r = await axios.get(`${API}/${id}`);
    setOutput(JSON.stringify(r.data, null, 2));
  };

  return (
    <Container maxWidth="sm" style={{ marginTop: 40 }}>
      <Paper elevation={4} style={{ padding: 30 }}>
        <Typography variant="h4" gutterBottom>
          Consent Dashboard
        </Typography>

        <Stack spacing={2}>
          <TextField
            label="Consent ID"
            value={id}
            onChange={e => setId(e.target.value)}
          />
          <TextField
            label="User"
            value={user}
            onChange={e => setUser(e.target.value)}
          />
          <TextField
            label="Purpose"
            value={purpose}
            onChange={e => setPurpose(e.target.value)}
          />

          <Stack direction="row" spacing={2}>
            <Button variant="contained" onClick={grant}>
              Grant
            </Button>
            <Button variant="outlined" color="error" onClick={revoke}>
              Revoke
            </Button>
            <Button variant="outlined" onClick={query}>
              Query
            </Button>
          </Stack>

          <Paper
            variant="outlined"
            style={{ padding: 15, background: "#f5f5f5" }}
          >
            <pre>{output}</pre>
          </Paper>
        </Stack>
      </Paper>
    </Container>
  );
}
