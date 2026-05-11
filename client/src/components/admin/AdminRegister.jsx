import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const BASE = `${import.meta.env.VITE_SERVER_URL}/api/user`;

function AdminRegister() {

  const [userName, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneno, setPhoneno] = useState("");
  const [password, setPassword] = useState("");

  const [msg, setMsg] = useState("");

  const registerAdmin = async () => {

    // Name validation
    if (!userName.trim()) {
      setMsg("Name is required");
      return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setMsg("Enter a valid email");
      return;
    }

    // Phone validation
    const phonePattern = /^[0-9]{8,15}$/;

    if (!phonePattern.test(phoneno)) {
      setMsg("Enter a valid phone number");
      return;
    }

    // Password validation
    if (password.length < 8) {
      setMsg("Password must be at least 8 characters");
      return;
    }

    try {

      const res = await axios.post(
        `${BASE}/register`,
        {
          userName,
          email,
          phoneno,
          password,
          role: "admin"
        }
      );

      setMsg(res.data.message);

    } catch (error) {

      setMsg(
        error.response?.data?.message || "Error"
      );

    }
  };

  return (
    <div className="d-flex justify-content-center mt-5">

      <div
        className="card shadow p-4"
        style={{ width: "400px" }}
      >

        <h4 className="text-center mb-4">
          Admin Registration
        </h4>

        <input
          className="form-control mb-2"
          placeholder="Name"
          value={userName}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="form-control mb-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="form-control mb-2"
          placeholder="Phone"
          value={phoneno}
          onChange={(e) => setPhoneno(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-2"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="btn btn-dark w-100"
          onClick={registerAdmin}
        >
          Register Admin
        </button>

        {msg && (
          <p className="mt-3 text-center">
            {msg}
          </p>
        )}

        <Link
          to="/"
          className="mt-2 text-center"
        >
          Login
        </Link>

      </div>

    </div>
  );
}

export default AdminRegister;