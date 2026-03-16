require("dotenv").config();
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const connectDB = require("./config/db");
const Message = require("./models/message");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const messageRoutes = require("./routes/messageRoutes");
const uploadRoutes = require("./routes/uploadRoutes");

const app = express();
const server = http.createServer(app);

 /*

# UPLOADS DIRECTORY SETUP

*/

const uploadsDir = path.join(__dirname, "uploads");

/* ensure uploads folder exists */
if (!fs.existsSync(uploadsDir)) {
  console.log("Creating uploads directory:", uploadsDir);
  fs.mkdirSync(uploadsDir, { recursive: true });
}

 /*

# SOCKET SERVER

*/

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  },
  transports: ["websocket"]
});

 /*

# DATABASE

*/

connectDB();

/*

# MIDDLEWARE

*/

app.use(cors());
app.use(express.json());

/* serve uploaded files */
app.use("/uploads", express.static(uploadsDir));

/*

# ROUTES

*/

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/upload", uploadRoutes);

app.get("/", (req, res) => {
  res.send("Messenger Backend Running");
});

/*

# ONLINE USERS TRACKING

*/

const onlineUsers = new Map();

/*

# SOCKET CONNECTION

*/

io.on("connection", (socket) => {

  console.log("User connected:", socket.id);

  /*
  USER JOINS
  */

  socket.on("join", (userId) => {
    onlineUsers.set(userId, socket.id);
    console.log("User joined:", userId);
  });

  /*
  SEND MESSAGE
  */

  socket.on("send_message", async (data) => {

   
try {

  const { sender, receiver, message, file } = data;

  const newMessage = new Message({
    sender,
    receiver,
    message,
    file
  });

  const savedMessage = await newMessage.save();

  const receiverSocket = onlineUsers.get(receiver);
  const senderSocket = onlineUsers.get(sender);

  if (receiverSocket) {
    io.to(receiverSocket).emit("receive_message", savedMessage);
  }

  if (senderSocket) {
    io.to(senderSocket).emit("receive_message", savedMessage);
  }

} catch (error) {

  console.error("Message error:", error);

}


  });

  /*
  DISCONNECT
  */

  socket.on("disconnect", () => {

    
console.log("User disconnected:", socket.id);

for (const [userId, socketId] of onlineUsers.entries()) {

  if (socketId === socket.id) {
    onlineUsers.delete(userId);
    break;
  }

}


  });

});

/*

# START SERVER

*/

const PORT = 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
