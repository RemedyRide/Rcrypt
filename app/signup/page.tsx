"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { User, Lock, Mail, KeyRound, Copy } from "lucide-react";

const SignupPage = () => {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const generateSecurePassword = (length = 16) => {
    const charset =
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~[]{}|;:,.<>?";
    let pass = "";
    const array = new Uint32Array(length);
    window.crypto.getRandomValues(array);
    for (let i = 0; i < length; i++) {
      pass += charset[array[i] % charset.length];
    }
    return pass;
  };

  // FIXED: Use the local function instead of backend call
  const handleGeneratePassword = () => {
    const newPassword = generateSecurePassword(12); // Generate 12-character password
    setPassword(newPassword);
    setConfirmPassword(newPassword);
    setCopied(false);
  };

  const handleCopyPassword = async () => {
    if (password) {
      try {
        await navigator.clipboard.writeText(password);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        // Fallback for older browsers
        const textArea = document.createElement("textarea");
        textArea.value = password;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        alert("Signup successful! Redirecting to login...");
        router.push("/login");
      } else {
        alert(`Signup failed: ${data.error || "Unknown error"}`);
      }
    } catch (error) {
      console.error("Signup error:", error);
      alert("An unexpected error occurred.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
        {/* Text Section */}
        <div className="text-white text-center md:text-left max-w-md">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Join us today</h1>
          <p className="text-base md:text-lg leading-relaxed">
            Create your account to access amazing features and manage your
            content easily. We're glad to have you here!
          </p>
        </div>

        {/* Form Section */}
        <div className="w-full sm:max-w-sm bg-white bg-opacity-90 shadow-2xl rounded-2xl p-8 mt-8 md:mt-0 md:ml-auto md:mr-10">
          <h2 className="text-center text-purple-700 text-xl font-bold mb-6">
            SIGN UP
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="relative">
              <User className="absolute top-3 left-3 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Full Name"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-400"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="relative">
              <Mail className="absolute top-3 left-3 text-gray-400 w-5 h-5" />
              <input
                type="email"
                placeholder="Email"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password with generate + copy */}
            <div className="relative flex items-center gap-2">
              <Lock className="absolute top-3 left-3 text-gray-400 w-5 h-5 z-10" />
              <input
                type="text"
                placeholder="Password"
                className="flex-1 pl-10 pr-4 py-2 border border-gray-300 rounded-md bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-400"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={handleGeneratePassword}
                className="p-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition"
                title="Generate Password"
              >
                <KeyRound size={18} />
              </button>
              <button
                type="button"
                onClick={handleCopyPassword}
                disabled={!password}
                className="p-2 bg-gray-300 text-black rounded hover:bg-gray-400 disabled:bg-gray-200 disabled:text-gray-400 transition"
                title="Copy Password"
              >
                <Copy size={18} />
              </button>
            </div>

            <div className="relative">
              <Lock className="absolute top-3 left-3 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Confirm Password"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-400"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            {copied && (
              <p className="text-green-600 text-sm text-center">
                Password copied to clipboard!
              </p>
            )}

            {/* Password strength indicator */}
            {password && (
              <div className="text-xs text-gray-600">
                Password length: {password.length} characters
              </div>
            )}

            <button
              type="submit"
              className="mt-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-md font-semibold hover:from-purple-600 hover:to-pink-600 transition"
            >
              SIGN UP
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
