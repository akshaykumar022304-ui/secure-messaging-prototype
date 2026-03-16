const { io } = require("socket.io-client");

const socket = io("http://localhost:5000");

const userId = "user1";

socket.on("connect", () => {
    console.log("Client1 connected:", socket.id);

    socket.emit("join", userId);

    setTimeout(() => {

        socket.emit("send_message", {
            sender: "user1",
            receiver: "user2",
            message: "Hello from User1"
        });

    }, 3000);
});

socket.on("receive_message", (data) => {
    console.log("Client1 received:", data);
});