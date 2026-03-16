const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 10 * 1024 * 1024   // 10 MB
    }
});

/* absolute uploads directory */
const uploadDir = path.join(__dirname, "..", "uploads");

/* create folder ONCE when server starts */
if (!fs.existsSync(uploadDir)) {
    console.log("Creating uploads directory:", uploadDir);
    fs.mkdirSync(uploadDir, { recursive: true });
}

router.post("/", authMiddleware, upload.single("file"), (req, res) => {

    try {

        if (!req.file) {
            return res.status(400).json({ message: "No file uploaded" });
        }

        const uniqueName =
            Date.now() +
            "-" +
            Math.round(Math.random() * 1e9) +
            path.extname(req.file.originalname);

        const filePath = path.join(uploadDir, uniqueName);

        console.log("Saving file to:", filePath);

        console.log("UPLOAD DIR:", uploadDir);
        console.log("DIR EXISTS:", fs.existsSync(uploadDir));

        fs.writeFileSync(filePath, req.file.buffer);

        res.json({
            filePath: `/uploads/${uniqueName}`
        });

    } catch (error) {

        if (error.code === "LIMIT_FILE_SIZE") {
            return res.status(400).json({ message: "File too large (max 10MB)" });
        }

        console.error("Upload error:", error);

        res.status(500).json({
            message: "File upload failed"
        });

    }

});

module.exports = router;