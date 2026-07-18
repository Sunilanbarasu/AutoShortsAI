const express = require("express");
const router = express.Router();

const { extractFrames } = require("../services/frameExtractor");

router.get("/test", async (req, res) => {

    try {

        const frames = await extractFrames("uploads/1784380060457.mp4");

        res.json({
            success: true,
            frames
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