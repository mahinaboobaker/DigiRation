import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {

    if (
      email === "admin@digiration.com" &&
      password === "admin123"
    ) {
      navigate("/admin");
    } else {
      alert("Invalid Admin Credentials");
    }

  };

  return (
    <div className="min-h-screen bg-green-700 flex justify-center items-center">

      <div className="bg-white p-8 rounded-xl w-[400px] shadow-xl">

        <h1 className="text-3xl font-bold text-center text-green-700">
          Admin Login
        </h1>

        <input
          className="border w-full p-3 mt-8 rounded"
          placeholder="Admin Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          className="border w-full p-3 mt-5 rounded"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button
          onClick={login}
          className="bg-green-700 text-white w-full p-3 mt-6 rounded"
        >
          Login
        </button>

      </div>

    </div>
  );
}

export default AdminLogin;