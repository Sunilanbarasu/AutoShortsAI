const express = require("express");
const router = express.Router();

const { extractFrames } = require("../services/frameExtractor");
const { generateMetadata } = require("../services/geminiService");

// Test using an uploaded video
router.get("/video", async (req, res) => {
    try {

        // Change this to your uploaded video path
        const videoPath = "uploads/1784380060457.mp4";

        // Extract frames
        const frames = await extractFrames(videoPath);

        // Generate AI metadata from frames
        const metadata = await generateMetadata(frames);

        res.json({
            success: true,
            frames,
            metadata
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

// Existing filename test
router.get("/test", async (req, res) => {
    try {

        const result = await generateMetadata([
            "/frames/frame-001_1.jpg"
        ]);

        res.json({
            success: true,
            metadata: result
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

module.exports = router;