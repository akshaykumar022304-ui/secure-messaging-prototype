import { useState, useEffect, useRef } from "react";
import UserList from "../components/UserList.jsx";
import api from "../services/api";
import MessageInput from "../components/MessageInput";
import socket from "../socket";

function Chat() {

    const [selectedUser, setSelectedUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const [myUserId, setMyUserId] = useState(null);
    const [myName, setMyName] = useState("");

    const selectedUserRef = useRef(null);

    const bottomRef = useRef(null);

    /*
    ====================
    FETCH CHAT HISTORY
    ====================
    */
    const fetchMessages = async () => {

        if (!selectedUser) return;

        try {

            const res = await api.get(`/messages/${selectedUser._id}`);
            setMessages(res.data);

        } catch (error) {
            console.error("Failed to load messages", error);
        }

    };

    useEffect(() => {

        setMessages([]);

        if (selectedUser) {
            fetchMessages();
        }

    }, [selectedUser]);

    /*
    ====================
    GET LOGGED IN USER ID
    ====================
    */
    useEffect(() => {

        const token = sessionStorage.getItem("token");

        if (token) {
            const payload = JSON.parse(atob(token.split(".")[1]));
            setMyUserId(payload.userId);
        }

    }, []);

    /*
    ====================
    GET LOGGED IN USER NAME
    ====================
    */
    useEffect(() => {

        const name = sessionStorage.getItem("myName");

        if (name) {
            setMyName(name);
        }

    }, []);

    /*
    ====================
    SOCKET CONNECTION
    ====================
    */
    useEffect(() => {
        if (!myUserId) return;

        // connect once
        if (!socket.connected) {
            socket.connect();
            console.log("Socket connected:", socket.id);
        }

        socket.emit("join", myUserId);
        console.log("Joined socket room:", myUserId);

        const handleReceiveMessage = (message) => {
            const currentChat = selectedUserRef.current;
            if (!currentChat) return;

            const sender = String(message.sender);
            const receiver = String(message.receiver);

            const currentUser = String(myUserId);
            const chatUser = String(currentChat._id);

            if (
                (sender === chatUser && receiver === currentUser) ||
                (sender === currentUser && receiver === chatUser)
            ) {
                setMessages(prev => [...prev, message]);
            }
        };

        socket.on("receive_message", handleReceiveMessage);

        return () => {
            socket.off("receive_message", handleReceiveMessage);
            socket.disconnect();
        };

    }, [myUserId]);

    /*
    ====================
    RECEIVE REALTIME MESSAGE
    ====================
    */
    useEffect(() => {

        const handleReceiveMessage = (message) => {

            const currentChat = selectedUserRef.current;
            if (!currentChat) return;

            const sender = String(message.sender);
            const receiver = String(message.receiver);

            const currentUser = String(myUserId);
            const chatUser = String(currentChat._id);

            if (
                (sender === chatUser && receiver === currentUser) ||
                (sender === currentUser && receiver === chatUser)
            ) {
                setMessages(prev => [...prev, message]);
            }

        };

        socket.off("receive_message");
        socket.on("receive_message", handleReceiveMessage);

        return () => {
            socket.off("receive_message", handleReceiveMessage);
        };

    }, [myUserId]);

    /*
    ====================
    TRACK SELECTED USER
    ====================
    */
    useEffect(() => {
        selectedUserRef.current = selectedUser;
    }, [selectedUser]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    return (
        <div>

            <p>Logged in as: <strong>{myName}</strong></p>

            <div style={{ display: "flex", height: "80vh" }}>

                <div style={{
                    width: "30%",
                    borderRight: "1px solid #ccc",
                    padding: "10px"
                }}>
                    <UserList setSelectedUser={setSelectedUser} />
                </div>

                <div style={{
                    width: "70%",
                    padding: "10px"
                }}>

                    {selectedUser ? (
                        <>
                            <h3>Chat with {selectedUser.name}</h3>

                            {messages.map((msg) => (
                                <div key={msg._id} style={{ marginBottom: "10px" }}>
                                    <strong>
                                        {msg.sender?.toString() === myUserId ? "You" : selectedUser.name}:
                                    </strong>

                                    {/* TEXT MESSAGE */}
                                    {msg.message && <div>{msg.message}</div>}

                                    {/* FILE MESSAGE */}
                                    {msg.file && (
                                        msg.file.match(/\.(jpg|jpeg|png|gif)$/i) ? (
                                            <div>
                                                <img
                                                    src={`http://localhost:5000${msg.file}`}
                                                    style={{ maxWidth: "200px", borderRadius: "8px" }}
                                                />
                                            </div>
                                        ) : (
                                            <div>
                                                <a
                                                    href={`http://localhost:5000${msg.file}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    Download file
                                                </a>
                                            </div>
                                        )
                                    )}
                                </div>
                            ))}

                            <div ref={bottomRef}></div>

                            <MessageInput
                                selectedUser={selectedUser}
                                onMessageSent={(msg) => setMessages(prev => [...prev, msg])}
                            />
                        </>
                    ) : (
                        <p>Select a user to start chatting</p>
                    )}

                </div>

            </div>

        </div>
    );

}

export default Chat;