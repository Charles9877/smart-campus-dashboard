const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/stats', (req, res) => {
    res.json({
        totalPeople: Math.floor(Math.random() * 500 + 1200),
        occData: [
            Math.floor(Math.random() * 100 + 200), // Library
            Math.floor(Math.random() * 150 + 300), // Main Hall
            Math.floor(Math.random() * 50 + 80),   // Gym
            Math.floor(Math.random() * 80 + 150),  // Cafeteria
            Math.floor(Math.random() * 40 + 60)    // Lab A
        ],
        currentKW: (Math.random() * 50 + 150).toFixed(1),
        engData: Array.from({length: 6}, () => Math.floor(Math.random() * 50 + 150))
    });
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
    console.log(`Smart Campus Server running at http://localhost:${port}`);
});