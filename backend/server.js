const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        message: 'Eventour API berhasil dijalankan!'
    });
});

app.listen(3000, () => {
    console.log('Server berjalan di http://localhost:3000');
});