import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();

        
try {

  await api.post("/auth/register", {
    name,
    email,
    password
  });

  alert("Account created! Please login.");
  navigate("/");

} catch (error) {

  alert(error.response?.data?.message || "Registration failed");

}


    };

    return (
        <div style={{ padding: "40px" }}>

            ```
            <h2>Register</h2>

            <form onSubmit={handleRegister}>

                <div>
                    <input
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div>
                    <input
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div>
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button type="submit">Register</button>

            </form>

        </div>


);
}

export default Register;
