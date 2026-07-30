

import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import bg from "../assets/authBg.png";
import { userDataContext } from "../context/userContext";
import axios from "axios";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const { serverUrl, setUserData } = useContext(userDataContext);
  const navigate = useNavigate();

  const handleSingIn = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);

    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/signin`,
        { email, password },
        { withCredentials: true }
      );

      setUserData(result.data);
      setLoading(false);

      navigate("/customize");
    } catch (error) {
      console.log("SIGNIN ERROR:", error);
      console.log("SERVER RESPONSE:", error?.response?.data);

      setLoading(false);
      setUserData(null);

      setErr(
        error?.response?.data?.message || "Invalid credentials or server error"
      );
    }
  };

  return (
    <div
      className="w-screen min-h-screen flex justify-center items-center bg-cover bg-center bg-no-repeat p-4"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <form
        className="w-full max-w-[550px] min-h-[550px] bg-[#00000055] backdrop-blur-md rounded-2xl shadow-2xl shadow-black/50 flex flex-col items-center justify-center gap-6 px-8 py-10"
        onSubmit={handleSingIn}
      >
        <h1 className="text-white text-4xl font-bold text-center mb-4">
          Sign In to <span className="text-blue-400">Virtual Assistant</span>
        </h1>

        {/* Email */}
        <input
          type="email"
          placeholder="Enter your Email"
          className="w-[85%] h-[65px] bg-transparent border-2 border-white rounded-2xl text-white placeholder-gray-300 px-[20px] outline-none"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password */}
        <div className="w-[85%] h-[65px] border-2 border-white rounded-2xl flex items-center px-6">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your Password"
            className="flex-1 h-full bg-transparent outline-none text-white placeholder-gray-300 pl-2"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="p-2 ml-2"
          >
            {showPassword ? (
              <FaEye className="text-white text-xl" />
            ) : (
              <FaEyeSlash className="text-white text-xl" />
            )}
          </button>
        </div>

        {/* Error */}
        {err && <p className="text-red-500 text-[17px]">*{err}</p>}

        {/* Button */}
        <button
          type="submit"
          className="mt-4 w-[220px] h-[60px] bg-white text-black rounded-full text-xl font-semibold hover:scale-105 transition-all disabled:opacity-60"
          disabled={loading}
        >
          {loading ? "Loading..." : "Sign In"}
        </button>

        <p className="text-white text-lg text-center">
          Want to create a new account?{" "}
          <Link to="/signup" className="text-blue-400 font-semibold hover:underline">
            Sign Up
          </Link>
        </p>
      </form>
    </div>
  );
};

export default SignIn;