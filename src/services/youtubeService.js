const fs = require("fs");
const { google } = require("googleapis");

async function uploadToYoutube(auth, videoPath, metadata) {

    if (!fs.existsSync(videoPath)) {
        throw new Error(`Video not found: ${videoPath}`);
    }

    const youtube = google.youtube({
        version: "v3",
        auth
    });

    const response = await youtube.videos.insert({

        part: [
            "snippet",
            "status"
        ],

        requestBody: {

            snippet: {

                title: metadata.title || "",

                description: `${metadata.description || ""}

${metadata.hashtags || ""}`,

                categoryId: metadata.categoryId || "1",

                tags: metadata.hashtags
                    ? metadata.hashtags
                        .replace(/#/g, "")
                        .split(/\s+/)
                        .filter(Boolean)
                    : []

            },

            status: {

                privacyStatus: metadata.privacy || "public",

                selfDeclaredMadeForKids: false

            }

        },

        media: {

            body: fs.createReadStream(videoPath)

        }

    });

    return {

        success: true,

        videoId: response.data.id,

        url: `https://youtu.be/${response.data.id}`,

        data: response.data

    };

}

module.exports = {
    uploadToYoutube
};