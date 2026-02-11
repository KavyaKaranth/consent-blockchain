const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const API = "http://localhost:3000/api/consent";

app.post('/grant', async (req, res) => {
  const r = await axios.post(`${API}/grant`, req.body);
  res.json(r.data);
});

app.post('/revoke', async (req, res) => {
  const r = await axios.post(`${API}/revoke/${req.body.id}`);
  res.json(r.data);
});


app.get('/:id', async (req, res) => {
  const r = await axios.get(`${API}/${req.params.id}`);
  res.json(r.data);
});

app.use(express.static('public'));


app.listen(4000, () => console.log("UI running on http://localhost:4000"));
