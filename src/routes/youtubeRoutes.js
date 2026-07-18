const express = require("express");
const youtubeController = require("../controllers/youtubeController");

const router = express.Router();

router.post("/upload", youtubeController.upload);

module.exports = router;