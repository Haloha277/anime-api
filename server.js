const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

app.get('/api/anime', async (req, res) => {
    try {
        // Sumber baru: Nekos.best (sangat stabil)
        const response = await fetch("https://nekos.best/api/v2/neko");
        const result = await response.json();
        
        res.json({
            success: true,
            data: {
                image_url: result.results[0].url,
                source: "nekos.best"
            }
        });
    } catch (error) {
        // Kalau gagal, coba cadangan (Nekobot)
        try {
            const backupRes = await fetch("https://api.nekobot.xyz/api/image?type=neko");
            const backupData = await backupRes.json();
            res.json({
                success: true,
                data: {
                    image_url: backupData.message,
                    source: "nekobot.xyz"
                }
            });
        } catch (err) {
            res.status(500).json({ success: false, error: "Gagal mengambil gambar anime" });
        }
    }
});

if (process.env.NODE_ENV !== 'production') {
    const PORT = 3001; 
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`Anime API berjalan di http://localhost:${PORT}`);
    });
}

module.exports = app;
