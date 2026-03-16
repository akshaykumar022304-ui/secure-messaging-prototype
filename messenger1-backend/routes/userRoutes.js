const express = require("express");
const User = require("../models/user");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

/*
GET ALL USERS (except current user)
*/
router.get("/", authMiddleware, async (req, res) => {
  try {

    const users = await User.find({
      _id: { $ne: req.user.id }
    }).select("-password");

    res.json(users);

  } catch (error) {

    console.error("Fetch users error:", error);

    res.status(500).json({
      message: "Server error"
    });

  }
});

module.exports = router;