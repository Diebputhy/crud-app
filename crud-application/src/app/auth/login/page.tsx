"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passError, setPassError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError("");
    setPassError("");

    try {
      const res = await fetch("http://localhost:3001/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

       if (!res.ok) {
        // ✅ Example handling based on backend response
        if (res.status === 401) {
          const errData = await res.json();
          if (errData.message === "Invalid email") {
            setEmailError("Invalid email");
          } else if (errData.message === "Incorrect password") {
            setPassError("Password is not correct");
          } else {
            setPassError("Login failed");
          }
        } else {
          throw new Error("Login failed");
        }
        return;
      }

      
      const data = await res.json();
      sessionStorage.setItem("token", data.access_token);
      router.push("/products");
    } catch (err) {
      console.error(err);
      setPassError("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-300">
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded-2xl shadow-md md:w-1/3 w-96 h-80"
      >
        <h2 className="text-2xl font-bold mb-6 text-black ">Login</h2>
        
        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border rounded mb-10"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {emailError && <p className="text-red-500 text-sm mb-3">{emailError}</p>}
        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 border rounded mb-10"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {passError && (
          <p className="text-red-500 text-sm mb-3">{passError}</p>
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Login
        </button>
      </form>
    </div>
  );
}
