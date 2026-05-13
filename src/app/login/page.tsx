"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    const savedEmail = localStorage.getItem("email");
    const savedPassword = localStorage.getItem("password");

    if (!savedEmail) {
      router.push("/signup");
      return;
    }

    if (email === savedEmail && password === savedPassword) {
      sessionStorage.setItem("loggedIn", "true");
      router.push("/");
    } else if (email !== savedEmail) {
      router.push("/signup");
    } else {
      setError("Incorrect password");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-10 rounded-2xl shadow w-[400px] space-y-4"
      >
        <h1 className="text-3xl font-bold text-center">Login</h1>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-4 rounded-xl"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-4 rounded-xl"
          required
        />

        {error && (
          <p className="text-red-500 text-center">{error}</p>
        )}

        <button className="w-full bg-black text-white py-4 rounded-xl">
          Login
        </button>
      </form>
    </main>
  );
}