"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { User, Lock } from "lucide-react";

const LoginPage = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8080/api/login", {
        // backend conenction here
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // need for cookies
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        alert("Login successful! Redirecting...");
        router.push("/profile");
      } else {
        alert(`Login failed: ${data.error || "Invalid credentials"}`);
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("An unexpected error occurred.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
        <div className="text-white text-center md:text-left max-w-md">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Welcome to website
          </h1>
          <p className="text-base md:text-lg leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute
            irure dolor in reprehenderit in voluptate velit esse cillum dolore
            eu fugiat nulla pariatur.
          </p>
        </div>

        <div className="w-full sm:max-w-sm bg-white bg-opacity-90 shadow-2xl rounded-2xl p-8 mt-8 md:mt-0 md:ml-auto md:mr-10">
          <h2 className="text-center text-purple-700 text-xl font-bold mb-6">
            USER LOGIN
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="relative">
              <User className="absolute top-3 left-3 text-gray-900 w-5 h-5" />
              <input
                type="email"
                placeholder="Email"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder:font-medium placeholder-gray-600"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="relative">
              <Lock className="absolute top-3 left-3 text-gray-900 w-5 h-5" />
              <input
                type="password"
                placeholder="Password"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder:font-medium placeholder-gray-600"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="flex justify-between items-center text-sm text-gray-900">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-purple-600" />
                Remember
              </label>
              <a href="#" className="text-purple-600 hover:underline">
                Forgot password?
              </a>
            </div>
            <button
              type="submit"
              className="mt-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-md font-semibold hover:from-purple-600 hover:to-pink-600 transition"
            >
              LOGIN
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
