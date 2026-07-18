const path = require("path");
const oauth2Client = require("../auth/oauth");
const { uploadToYoutube } = require("../services/youtubeService");

exports.upload = async (req, res) => {

    try {

        const { filename, metadata } = req.body;

        if (!filename || !metadata) {
            return res.status(400).json({
                success: false,
                message: "filename and metadata are required"
            });
        }

        const videoPath = path.join(process.cwd(), "uploads", filename);

        const result = await uploadToYoutube(
            oauth2Client,
            videoPath,
            metadata
        );

        res.json({
            success: true,
            youtube: result,
            videoId: result.id,
            url: `https://youtu.be/${result.id}`
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};