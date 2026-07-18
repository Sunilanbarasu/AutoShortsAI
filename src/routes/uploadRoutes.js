const express = require("express");
const multer = require("multer");
const path = require("path");

const uploadController = require("../controllers/uploadController");

const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },

    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({
    storage
});

router.post(
    "/",
    (req, res, next) => {
        console.log("================================");
        console.log("📤 Upload Request Received");
        console.log("Content-Type:", req.headers["content-type"]);
        next();
    },

    upload.array("video", 100),

    (req, res, next) => {
        console.log("📁 Uploaded Files:");
        console.log(req.files);
        next();
    },

    uploadController.uploadVideo
);

module.exports = router;