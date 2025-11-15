
// import React, { useState } from "react";
// import axios from "axios";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const submit = async (e) => {
//     e.preventDefault();
//     setError("");
//     try {
//       const response = await axios.post("http://localhost:5000/api/auth/login", {
//         email,
//         password,
//       });
//       // Save token received from backend
//       localStorage.setItem("token", response.data.token);
//       alert("Login successful!");
//       // Redirect to admin page
//       window.location.href = "/admin";
//     } catch (err) {
//       if (err.response && err.response.data && err.response.data.message) {
//         setError(err.response.data.message);
//       } else {
//         setError("Login failed. Please try again.");
//       }
//     }
//   };

//   return (
//     <form onSubmit={submit} style={{ padding: 40 }}>
//       <h2>Login</h2>
//       {error && <p style={{ color: "red" }}>{error}</p>}
//       <input
//         type="email"
//         placeholder="Email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         required
//         style={{ display: "block", margin: "8px 0", width: "300px", height: "30px" }}
//       />
//       <input
//         type="password"
//         placeholder="Password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//         required
//         style={{ display: "block", margin: "8px 0", width: "300px", height: "30px" }}
//       />
//       <button type="submit">Login</button>
//     </form>
//   );
// }
import React, { useState } from "react";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });
      localStorage.setItem("token", res.data.token);
      window.location.href = "/admin";
    } catch (err) {
      setError(
        err.response && err.response.data && err.response.data.message
          ? err.response.data.message
          : "Login failed!"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="bg-[#18181c] rounded-xl shadow-xl flex flex-col items-center px-8 py-10 w-full max-w-sm">
        <div className="flex flex-col items-center mb-6">
          <div className="bg-gray-800 w-12 h-12 rounded-full flex items-center justify-center mb-3">
            {/* You can put your logo here */}
            <span className="text-2xl text-blue-400">⏺️</span>
          </div>
        </div>
        <form onSubmit={handleLogin} className="w-full">
          {error && <div className="mb-2 text-center text-red-400">{error}</div>}
          <div className="mb-2">
            <input
              type="email"
              className="w-full py-2 px-3 rounded-lg bg-[#23232b] text-white placeholder-gray-500 focus:outline-none"
              placeholder="email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-4">
            <input
              type="password"
              className="w-full py-2 px-3 rounded-lg bg-[#23232b] text-white placeholder-gray-500 focus:outline-none"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-bold transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
