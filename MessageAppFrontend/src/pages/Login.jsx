import { useState } from "react";
import api from "../services/api";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {

        try {

            const response = await api.post("/auth/login", {
                email: email,
                password: password
            });

            sessionStorage.setItem("token", response.data.token);
            sessionStorage.setItem("myName", response.data.user.name);

            alert("Login successful");

            // navigate instead of reload
            window.location.href = "/";

        } catch (error) {

            console.error(error);
            alert("Login failed");

        }
    };

    return (
        <div>

            <p>
                New user? <a href="/register">Register here</a>
            </p>

            <h2>Login</h2>

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <br /><br />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <br /><br />

            <button onClick={handleLogin}>
                Login
            </button>

        </div>
    );

}

export default Login;