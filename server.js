const express = require('express');
const app = express();
app.use(express.json());

// Store received location data (for demonstration only)
const locations = [];

app.post('/api/location', (req, res) => {
    const { latitude, longitude, accuracy, timestamp } = req.body;
    const record = {
        latitude,
        longitude,
        accuracy,
        timestamp,
        ip: req.ip,
        receivedAt: new Date().toISOString()
    };
    locations.push(record);
    console.log('Received location:', record);
    res.json({ ok: true });
});

app.get('/api/locations', (req, res) => {
    res.json(locations);
});

app.use(express.static('public')); // Put index.html in the public folder

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));