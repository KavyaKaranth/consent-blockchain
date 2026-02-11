const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const consentRoutes = require('./routes/consent');

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use('/api/consent', consentRoutes);

app.listen(3000, () => {
  console.log('API running on port 3000');
});
