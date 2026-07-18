const { extractFrames } = require("../services/frameExtractor");
const { generateMetadata } = require("../services/geminiService");

exports.uploadVideo = async (req, res) => {

    console.log("\n===============================");
    console.log("🚀 AI Upload Started");
    console.log("===============================\n");

    try {

        if (!req.files || req.files.length === 0) {

            return res.status(400).json({
                success: false,
                message: "No videos uploaded."
            });

        }

        const videos = [];

        for (let i = 0; i < req.files.length; i++) {

            const file = req.files[i];

            console.log(`🎬 Video ${i + 1} / ${req.files.length}`);
            console.log(`📄 Original Name : ${file.originalname}`);
            console.log(`💾 Saved Name    : ${file.filename}`);
            console.log(`📦 Size          : ${(file.size / 1024 / 1024).toFixed(2)} MB`);

            // ===========================
            // Extract Frames
            // ===========================

            console.log("🖼️ Extracting Frames...");

            const frames = await extractFrames(file.path);

            console.log(`✅ ${frames.length} Frames Extracted`);

            // ===========================
            // Generate AI Metadata
            // ===========================

            console.log("🤖 Generating AI Metadata...");

            const metadata = await generateMetadata(frames);

            console.log("✅ Metadata Generated");

            videos.push({

                id:
                    Date.now().toString() +
                    "-" +
                    Math.random().toString(36).substring(2, 8),

                filename: file.filename,

                originalName: file.originalname,

                size: file.size,

                path: file.path,

                status: "ready",

                uploadedAt: new Date().toISOString(),

                frames,

                metadata

            });

            console.log(`✅ ${file.originalname} Ready\n`);

        }

        console.log("===============================");
        console.log("🎉 All Videos Processed");
        console.log("===============================\n");

        res.json({

            success: true,

            total: videos.length,

            message: `${videos.length} video(s) processed successfully.`,

            videos

        });

    } catch (err) {

        console.error("\n❌ Upload Controller Error");
        console.error(err);

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};