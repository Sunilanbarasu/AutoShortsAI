const fs = require("fs");
const path = require("path");
const { google } = require("googleapis");

const credentials = require(path.join(process.cwd(), "credentials.json"));

const oauth2Client = new google.auth.OAuth2(
    credentials.web.client_id,
    credentials.web.client_secret,
    credentials.web.redirect_uris[0]
);

const tokenPath = path.join(process.cwd(), "token.json");

if (fs.existsSync(tokenPath)) {

    const tokens = JSON.parse(
        fs.readFileSync(tokenPath)
    );

    oauth2Client.setCredentials(tokens);

    console.log("✅ YouTube Account Connected");

}

module.exports = oauth2Client;