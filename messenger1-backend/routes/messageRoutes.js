const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const Message = require("../models/message");

const router = express.Router();

/*
====================
SEND MESSAGE
====================
*/
router.post("/", authMiddleware, async (req, res) => {
  try {

    const { receiverId, content } = req.body;

    const message = new Message({
      sender: req.user.userId,
      receiver: receiverId,
      message: content
    });

    const savedMessage = await message.save();

    console.log("Saved message:", savedMessage);

    res.status(201).json(savedMessage);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

/*
====================
GET CHAT HISTORY
====================
*/
router.get("/:userId", authMiddleware, async (req, res) => {
  try {

    const myId = req.user.userId;
    const otherUserId = req.params.userId;

    const messages = await Message.find({
      $or: [
        { sender: myId, receiver: otherUserId },
        { sender: otherUserId, receiver: myId }
      ]
    }).sort({ createdAt: 1 });

    res.json(messages);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;