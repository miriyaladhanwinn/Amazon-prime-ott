const express = require("express");
const path = require("path");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());

const VIDEOS_DIR = path.join(__dirname, "videos");

// Ensure videos directory exists
if (!fs.existsSync(VIDEOS_DIR)) {
    fs.mkdirSync(VIDEOS_DIR, { recursive: true });
}

// List available videos
app.get("/videos", (req, res) => {
    try {
        const files = fs.readdirSync(VIDEOS_DIR).filter(f => f.endsWith(".mp4"));
        res.json({ videos: files });
    } catch {
        res.json({ videos: [] });
    }
});

// Stream video with range support (proper video streaming)
app.get("/video/:filename", (req, res) => {
    const filePath = path.join(VIDEOS_DIR, req.params.filename);

    if (!fs.existsSync(filePath)) {
        return res.status(404).json({ error: "Video not found. Place your .mp4 files in the streaming/videos/ folder." });
    }

    const stat = fs.statSync(filePath);
    const fileSize = stat.size;
    const range = req.headers.range;

    if (range) {
        // Partial content (streaming / seeking support)
        const parts = range.replace(/bytes=/, "").split("-");
        const start = parseInt(parts[0], 10);
        const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
        const chunkSize = (end - start) + 1;

        res.writeHead(206, {
            "Content-Range": `bytes ${start}-${end}/${fileSize}`,
            "Accept-Ranges": "bytes",
            "Content-Length": chunkSize,
            "Content-Type": "video/mp4",
        });

        fs.createReadStream(filePath, { start, end }).pipe(res);
    } else {
        // Full file
        res.writeHead(200, {
            "Content-Length": fileSize,
            "Content-Type": "video/mp4",
            "Accept-Ranges": "bytes",
        });
        fs.createReadStream(filePath).pipe(res);
    }
});

app.listen(3001, () => {
    console.log("✅ Streaming server running on http://localhost:3001");
    console.log("📁 Place your .mp4 video files in the streaming/videos/ folder");
});
