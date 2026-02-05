'use client'

import React, { useState } from "react";
import Link from "next/link";
import { authService } from "@/utils/auth-service";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSent, setIsSent] = useState(false); 

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authService.forgotPassword(email);
      setIsSent(true);
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to send reset email");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="w-screen h-screen bg-white flex justify-center items-center px-4">
      <div className="w-full max-w-md h-[500px] shadow-lg rounded-2xl p-6">
        
        <div className="w-full h-[30%] flex justify-center items-center flex-col gap-2">
          <img src={"/urban_light.png"} width={100} height={100} alt="logo" />
          <div className="text-2xl text-black font-bold">Recover Password</div>
        </div>

        <div className="w-full h-[70%] flex flex-col justify-center">
          {isSent ? (
            <div className="text-center space-y-4">
              <div className="text-green-600 font-semibold">✔ Reset link sent!</div>
              <p className="text-gray-600 text-sm">Please check your email (and spam folder) for further instructions.</p>
              <Link href="/" className="block text-black font-bold hover:underline">
                Back to Login
              </Link>
            </div>
          ) : (
            <form className="flex flex-col items-center gap-4 w-full" onSubmit={handleSubmit}>
              <p className="text-sm text-gray-500 text-center mb-2">
                Enter your email address and we'll send you a link to reset your password.
              </p>
              
              <input
                type="email"
                placeholder="Email Address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 rounded-lg px-3 border-2 border-gray-300 focus:border-black focus:outline-none text-black placeholder-gray-400"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 rounded-lg bg-black text-white font-semibold hover:bg-gray-900 transition disabled:bg-gray-400"
              >
                {loading ? "Sending..." : "Send Reset Link"}
              </button>

              <div className="mt-4">
                <p className="text-sm text-gray-600">
                  Remembered your password?{" "}
                  <Link href="/" className="font-bold hover:underline text-black">
                    Login here
                  </Link>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}