const ffmpeg = require("fluent-ffmpeg");
const path = require("path");
const fs = require("fs");

const FRAMES_DIR = path.join(__dirname, "../../frames");

if (!fs.existsSync(FRAMES_DIR)) {
    fs.mkdirSync(FRAMES_DIR, { recursive: true });
}

function extractFrames(videoPath) {
    return new Promise((resolve, reject) => {

        // Clear old frames before extracting new ones
        fs.readdirSync(FRAMES_DIR).forEach(file => {
            if (file.endsWith(".jpg")) {
                fs.unlinkSync(path.join(FRAMES_DIR, file));
            }
        });

        ffmpeg(videoPath)
            .on("end", () => {

                const frames = fs
                    .readdirSync(FRAMES_DIR)
                    .filter(file => file.endsWith(".jpg"))
                    .sort()
                    .map(file => `/frames/${file}`);

                resolve(frames);

            })
            .on("error", reject)
            .screenshots({
                count: 8,
                filename: "frame-%03d.jpg",
                folder: FRAMES_DIR,
                size: "720x?"
            });

    });
}

module.exports = {
    extractFrames
};