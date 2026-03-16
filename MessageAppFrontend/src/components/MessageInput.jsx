import { useState } from "react";
import socket from "../socket";
import api from "../services/api";

function MessageInput({ selectedUser, onMessageSent }) {

    const [content, setContent] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);

    const sendMessage = async () => {

        if (!content.trim() && !selectedFile) return;

        try {

            const token = sessionStorage.getItem("token");
            const payload = JSON.parse(atob(token.split(".")[1]));

            let filePath = null;

            // upload file if selected
            if (selectedFile) {

                const formData = new FormData();
                formData.append("file", selectedFile);

                const res = await api.post("/upload", formData, {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                });

                filePath = res.data.filePath;
            }

            const newMessage = {
                sender: payload.userId,
                receiver: selectedUser._id,
                message: content,
                file: filePath
            };

            socket.emit("send_message", newMessage);

            if (onMessageSent) {
                onMessageSent(newMessage);
            }

            setContent("");
            setSelectedFile(null);

        } catch (error) {
            console.error("Failed to send message", error);
        }

    };

    return (
        <div style={{ marginTop: "10px" }}>

            <input
                type="text"
                value={content}
                placeholder="Type a message..."
                onChange={(e) => setContent(e.target.value)}
                style={{ width: "70%" }}
            />

            <input
                type="file"
                onChange={(e) => setSelectedFile(e.target.files[0])}
            />

            <button onClick={sendMessage}>Send</button>

            <button onClick={sendMessage}>
                Send
            </button>

        </div>
    );

}

export default MessageInput;