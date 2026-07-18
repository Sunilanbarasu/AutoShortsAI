const fs = require("fs");
const path = require("path");
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

async function generateMetadata(framePaths) {

    const contents = [];

    contents.push({
        text: `
You are an expert YouTube Shorts creator.

Analyze ALL the images.

Understand what the video is about.

Return ONLY valid JSON.

{
"title":"",
"description":"",
"hashtags":"",
"category":"",
"thumbnailText":""
}
`
    });

    for (const frame of framePaths) {

        const absolutePath = path.join(__dirname, "../../", frame);

        const imageBuffer = fs.readFileSync(absolutePath);

        contents.push({
            inlineData: {
                mimeType: "image/jpeg",
                data: imageBuffer.toString("base64")
            }
        });

    }

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents
    });

    const text = response.text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

    return JSON.parse(text);

}

module.exports = {
    generateMetadata
};