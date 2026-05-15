import { useState } from "react";
import { useAuth } from "../store/useAuth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("candidate");

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Hardcoded users
    if (username === "candidate" && password === "123"&&role==="candidate") {
      login("candidate", username);
      navigate("/candidate");
    } else if (username === "admin" && password === "123"&&role==="recruiter") {
      login("recruiter", username);
      navigate("/recruiter");
    } else {
      alert("Invalid username or password ❌");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow w-80"
      >
        <h2 className="text-xl font-bold mb-4 text-center">Login</h2>

        <input
          type="text"
          placeholder="Username"
          className="w-full mb-3 p-2 border rounded"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-3 p-2 border rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/*  Optional role selector (can remove if not needed) */}
        <select
          className="w-full mb-4 p-2 border rounded"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="candidate">Candidate</option>
          <option value="recruiter">Recruiter</option>
        </select>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded"
        >
          Login
        </button>

        {/*  Demo credentials hint */}
        <p className="text-xs text-gray-500 mt-3 text-center">
          Candidate: candidate / 123 <br />
          Recruiter: admin / 123
        </p>
      </form>
    </div>
  );
}