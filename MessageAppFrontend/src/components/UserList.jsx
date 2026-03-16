import { useEffect, useState } from "react";
import api from "../services/api";

function UserList({ setSelectedUser }) {

    const [users, setUsers] = useState([]);

    useEffect(() => {

        const fetchUsers = async () => {

            try {

                const res = await api.get("/users");

                const token = sessionStorage.getItem("token");
                if (!token) return;

                const payload = JSON.parse(atob(token.split(".")[1]));
                const myUserId = payload.userId;

                const filteredUsers = res.data.filter(
                    user => user._id !== myUserId
                );

                setUsers(filteredUsers);

            } catch (error) {
                console.error("Failed to fetch users", error);
            }

        };

        fetchUsers();

    }, []);

    return (
        <div>

            <h3>Users</h3>

            {users.map((user) => (
                <div
                    key={user._id}
                    onClick={() => setSelectedUser(user)}
                    style={{
                        padding: "10px",
                        borderBottom: "1px solid #eee",
                        cursor: "pointer"
                    }}
                >
                    {user.name}
                </div>
            ))}

        </div>
    );
}

export default UserList;