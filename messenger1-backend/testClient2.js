const { io } = require("socket.io-client");

const socket = io("http://localhost:5000");

const userId = "user2";

socket.on("connect", () => {
    console.log("Client2 connected:", socket.id);

    socket.emit("join", userId);
});

socket.on("receive_message", (data) => {
    console.log("Client2 received:", data);
});