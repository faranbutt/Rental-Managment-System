'use client'

import React, {useState} from "react";
import { useParams, useRouter } from "next/navigation";
import { authService } from "@/utils/auth-service";

export default function ResetPasswordPage(){
    const {token} = useParams();
    const router = useRouter();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) return alert("Passwords do not match!");
        setLoading(true);
        try{
            await authService.resetPassword(token as string, {password});
            alert("Password reset successful! You are now being logged in.")
            router.push('/dashboard');
        }catch(err:any){
            alert(err.response?.data?.message || "Invalid or expired token");
        }finally{
            setLoading(false);
        }

    }


    return (
        <main className="w-screen h-screen bg-white flex justify-center items-center px-4">
      <div className="w-full max-w-md shadow-lg rounded-2xl p-8 border border-gray-100">
        <h2 className="text-2xl font-bold text-black mb-6 text-center">Set New Password</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="password"
            placeholder="New Password"
            required
            className="w-full h-11 rounded-lg px-3 border-2 border-gray-300 focus:border-black outline-none text-black"
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            type="password"
            placeholder="Confirm Password"
            required
            className="w-full h-11 rounded-lg px-3 border-2 border-gray-300 focus:border-black outline-none text-black"
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <button 
            disabled={loading}
            className="w-full h-11 bg-black text-white rounded-lg font-bold hover:bg-gray-800 transition disabled:bg-gray-400"
          >
            {loading ? "Updating..." : "Update Password"}
          </button>
        </form>
      </div>
    </main>
    );
}