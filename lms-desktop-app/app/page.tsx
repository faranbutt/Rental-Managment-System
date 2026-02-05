'use client'

import Image from "next/image";
import Link from "next/link";
import { authService } from "@/utils/auth-service";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false); // Added loading state for better UX
  const router = useRouter();

  // Handle input changes dynamically
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Logic is good here
      await authService.login(formData);
      router.push("/dashboard");
    } catch (err: any) {
      alert(err.response?.data?.message || "Invalid Credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="w-screen h-screen bg-white flex justify-center items-center px-4">
      <div className="w-full max-w-md h-[500px] shadow-lg rounded-2xl">
        <div className="w-full h-[30%] flex justify-center items-center flex-col gap-2 rounded-t-2xl">
          <img src={"/urban_light.png"} width={100} height={100} alt="logo" />
          <div className="text-2xl text-black font-bold">User Login</div>
        </div>

        <div className="w-full h-[70%] flex items-center">
          <form className="flex flex-col items-center gap-4 w-full px-6" onSubmit={handleSubmit}>
            <input
              type="email" 
              name="email"
              placeholder="Email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full h-11 rounded-lg px-3 border-2 border-gray-300 focus:border-black focus:outline-none placeholder-gray-400 text-black"
            />

            <input
              type="password"
              name="password" // Must match state key
              placeholder="Password"
              required
              value={formData.password}
              onChange={handleChange}
              className="w-full h-11 rounded-lg px-3 border-2 border-gray-300 focus:border-black focus:outline-none placeholder-gray-400 text-black"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-lg bg-black text-white font-semibold hover:bg-gray-900 transition disabled:bg-gray-400"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            <Link href="/forgot-password"  className="text-sm text-black hover:underline">
              Forgot Password?
            </Link> 
            
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <Link href="/signup" className="font-bold hover:underline text-black">
                Register here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}