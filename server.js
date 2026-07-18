const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const fs = require("fs");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ================= Middleware =================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================= Static Folders =================
app.use(express.static("public"));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/frames", express.static(path.join(__dirname, "frames")));

// ================= Routes =================
const uploadRoutes = require("./src/routes/uploadRoutes");
const geminiRoutes = require("./src/routes/geminiRoutes");
const frameRoutes = require("./src/routes/frameRoutes");
const authRoutes = require("./src/routes/authRoutes");
const youtubeRoutes = require("./src/routes/youtubeRoutes");


// ================= API Routes =================
app.use("/api/upload", uploadRoutes);
app.use("/api/gemini", geminiRoutes);
app.use("/api/frame", frameRoutes);
app.use("/api/youtube", youtubeRoutes);


// ================= Authentication =================
app.use("/auth", authRoutes);

// ================= Status Route =================
app.get("/api/status", (req, res) => {

    const connected = fs.existsSync(
        path.join(__dirname, "token.json")
    );

    res.json({
        success: true,
        message: "Server Running",
        youtubeConnected: connected
    });

});

// ================= Home =================
app.get("/", (req, res) => {

    res.json({
        success: true,
        app: "AutoShortsAI",
        version: "1.1.0",
        youtubeConnected: fs.existsSync(
            path.join(__dirname, "token.json")
        ),
        endpoints: {
            status: "/api/status",
            upload: "/api/upload",
            gemini: "/api/gemini",
            frames: "/api/frame",
            youtubeLogin: "/auth/google",
            youtubeUpload: "/api/youtube/upload",
        }
    });

});

// ================= 404 =================
app.use((req, res) => {

    res.status(404).json({
        success: false,
        message: "Route Not Found"
    });

});

// ================= Error Handler =================
app.use((err, req, res, next) => {

    console.error("❌ Server Error:");
    console.error(err);

    res.status(500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });

});

// ================= Start Server =================
app.listen(PORT, () => {

    console.log("");
    console.log("=======================================");
    console.log("🚀 AutoShortsAI Running");
    console.log(`🌐 Server : http://localhost:${PORT}`);
    console.log("🤖 Gemini AI : Enabled");
    console.log("🖼️ Frame Extractor : Enabled");
    console.log("🎥 YouTube OAuth : Enabled");
    console.log(
        `🔐 YouTube Connected : ${
            fs.existsSync(path.join(__dirname, "token.json"))
                ? "YES ✅"
                : "NO ❌"
        }`
    );
    console.log(`🔑 Login : http://localhost:${PORT}/auth/google`);
    console.log(`📤 Upload API : http://localhost:${PORT}/api/youtube/upload`);
    console.log("=======================================");

});