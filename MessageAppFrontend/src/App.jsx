import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Chat from "./pages/Chat";
import Register from "./pages/Register";

function App() {

  const token = sessionStorage.getItem("token");

  return (<div>

    ```
    <h1>Secure Messaging App</h1>

    <Routes>

      <Route
        path="/"
        element={token ? <Navigate to="/chat" /> : <Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/chat"
        element={token ? <Chat /> : <Navigate to="/" />}
      />

    </Routes>

  </div>


);
}

export default App;
