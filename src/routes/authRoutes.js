const express = require("express");
const fs = require("fs");
const path = require("path");

const oauth2Client = require("../auth/oauth");

const router = express.Router();

const SCOPES = [
    "https://www.googleapis.com/auth/youtube.upload"
];

// ================= Login =================
router.get("/google", (req, res) => {

    const authUrl = oauth2Client.generateAuthUrl({
        access_type: "offline",
        prompt: "consent",
        scope: SCOPES
    });

    console.log("🔑 Redirecting to Google OAuth...");
    res.redirect(authUrl);

});

// ================= Callback =================
router.get("/google/callback", async (req, res) => {

    try {

        const { code } = req.query;

        if (!code) {
            return res.status(400).send("Authorization code missing.");
        }

        const { tokens } = await oauth2Client.getToken(code);

        oauth2Client.setCredentials(tokens);

        fs.writeFileSync(
            path.join(process.cwd(), "token.json"),
            JSON.stringify(tokens, null, 2)
        );

        console.log("✅ YouTube Connected Successfully");

        res.send(`
            <html>
                <body style="font-family:Arial;text-align:center;padding-top:80px">
                    <h1>✅ YouTube Connected!</h1>
                    <p>You can close this tab and return to AutoShortsAI.</p>
                </body>
            </html>
        `);

    } catch (err) {

        console.error(err);

        res.status(500).send("Authentication Failed");

    }

});

// ================= Status =================
router.get("/status", (req, res) => {

    const connected = fs.existsSync(
        path.join(process.cwd(), "token.json")
    );

    res.json({
        success: true,
        connected
    });

});

module.exports = router;