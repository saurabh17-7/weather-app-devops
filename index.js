const express = require('express');
const axios = require('axios');
const app = express();

const PORT = 3000;

app.get('/', async (req, res) => {
    res.send('Weather App is running!');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
