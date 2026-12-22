
const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());

// API
app.get('/api', (req, res) => {
    res.json({
        message: 'Eventour API berhasil dijalankan!'
    });
});

// Menampilkan frontend React
const frontendPath = path.join(__dirname, '../frontend/dist');

app.use(express.static(frontendPath));

// Mengarahkan halaman selain API ke React
app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server berjalan di port ${PORT}`);
});
