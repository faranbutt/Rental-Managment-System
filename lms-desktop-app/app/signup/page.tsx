'use client'
import React, { useState } from "react";
import { authService } from "@/utils/auth-service";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Signup(){
    const [formData, setFormData] = useState({fullName:"",email:"",password:""})
    const [loading, setLoading] = useState(false);
    const router  = useRouter();
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try{
            await authService.signup(formData);
            router.push('/dashboard');
        }catch(err:any){
           console.error("Signup Error Details:", err.response?.data);
            alert(err.response?.data?.message || "Signup failed");
        }finally{
            setLoading(false);
        }

    }

    const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        });
    };


    return (
        <main className="w-screen h-screen bg-white flex justify-center items-center px-4">
      <div className="w-full max-w-md h-[500px] shadow-lg rounded-2xl">
        <div className="w-full h-[30%] flex justify-center items-center flex-col gap-2 rounded-t-2xl">
          <div>
            <img src={"/urban_light.png"} width={100} height={100} alt="faran" />
          </div>
          <div className="text-2xl text-black font-bold">User Signup</div>
        </div>

        <div className="w-full h-[70%] flex items-center">
          <form className="flex flex-col items-center gap-4 w-full px-6" onSubmit={handleSubmit}>
            
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Full Name" required
              className="w-full h-11 rounded-lg px-3 border-2 border-gray-300 focus:border-black focus:outline-none placeholder-gray-400"
            />
            
            <input
              type="email"
              name="email"
              placeholder="Email address" 
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full h-11 rounded-lg px-3 border-2 border-gray-300 focus:border-black focus:outline-none placeholder-gray-400"
            />

            <input
              type="password"
              name="password"
              placeholder="Password" 
              required
              value={formData.password}
              onChange={handleChange}
              className="w-full h-11 rounded-lg px-3 border-2 border-gray-300 focus:border-black focus:outline-none placeholder-gray-400"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-lg bg-black text-white font-semibold hover:bg-gray-900 transition disabled:bg-gray-400"
            >
                {loading ? "Creating Account..." : "Signup"}
            </button>
            <Link href="/forgot-password" className="text-sm text-black hover:underline">
              Forgot Password?
            </Link> 
            <text className="text-sm text-gray-600">
              Already have an account?{" "}
              <Link href="/" className="font-normal hover:underline text-black">
                Login here
              </Link>
            </text>
          </form>
        </div>
      </div>
    </main>
    );
}