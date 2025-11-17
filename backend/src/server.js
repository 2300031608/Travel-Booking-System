const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => res.send('Travel Booking API running'));
app.get('/flights', (req, res) => res.json([{id:1, from:"NYC", to:"LON"}]));

app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
