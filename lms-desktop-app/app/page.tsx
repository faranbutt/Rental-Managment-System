import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="w-screen h-screen bg-white flex justify-center items-center px-4">
      <div className="w-full max-w-md h-[500px] shadow-lg rounded-2xl">
        
        <div className="w-full h-[30%] flex justify-center items-center flex-col gap-2 rounded-t-2xl">
          <div>
            <img src={"/urban_light.png"} width={100} height={100} alt="faran" />
          </div>
          <div className="text-2xl text-black font-bold">User Login</div>
        </div>

        <div className="w-full h-[70%] flex items-center">
          <form className="flex flex-col items-center gap-4 w-full px-6">
            
            
            <input
              type="text"
              placeholder="Username"
              className="w-full h-11 rounded-lg px-3 border-2 border-gray-300 focus:border-black focus:outline-none placeholder-gray-400"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full h-11 rounded-lg px-3 border-2 border-gray-300 focus:border-black focus:outline-none placeholder-gray-400"
            />

            <button
              type="submit"
              className="w-full h-11 rounded-lg bg-black text-white font-semibold hover:bg-gray-900 transition"
            >
              Login
            </button>
            <Link href="#" className="text-sm text-black hover:underline">
              Forgot Password?
            </Link> 
            <text className="text-sm text-gray-600">
              Don't have an account?{" "}
              <Link href="/dashboard" className="font-normal hover:underline text-black">
                Register here
              </Link>
            </text>
          </form>
        </div>
      </div>
    </main>
  );
}
