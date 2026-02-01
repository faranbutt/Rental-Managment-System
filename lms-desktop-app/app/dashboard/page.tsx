'use client'
import { useState } from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { LayoutDashboard, ShoppingCart, Package, Receipt, ScrollText, MoonIcon, SunIcon } from "lucide-react";
import { Dashboard, Inventory, Quotations, OrderandRentals, Invoices } from "@/components/main-comps/main-comps-exporter";

export default function Home() {
  const [activePage, setActivePage] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(false);

  return (
    /* 2. Dynamic background and text colors based on darkMode state */
    <main className={`w-full min-h-screen flex transition-colors duration-300 ${darkMode ? "bg-zinc-950 text-white" : "bg-white text-black"}`}>

      {/* SIDEBAR */}
      <div className={`w-[25%] min-h-screen border-r-2 flex flex-col shrink-0 ${darkMode ? "border-zinc-800 bg-zinc-900 shadow-none" : "border-gray-300 bg-white shadow-lg"}`}>
        
        {/* Logo Section */}
        <div className="w-full h-[100px] flex items-center justify-between px-4 shrink-0">
          <img src={darkMode ? "/urban_light.png" : "/urban_light.png"} width={80} alt="logo" className="rounded-xl"/>
          <div>
            <div className={`text-xl font-bold ${darkMode ? "text-white" : "text-black"}`}>Moon Light Events</div>
            <div className="text-gray-400 text-sm">Rental Management</div>
          </div>
        </div>

        {/* Navigation Section */}
        <div className="w-full flex-1 flex flex-col justify-start items-center gap-4 py-6">
          
          {/* Navigation Items - Updated logic to handle dark styles */}
          {[
            { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard /> },
            { id: "inventory", label: "Inventory", icon: <Package /> },
            { id: "quotations", label: "Quotations", icon: <Receipt /> },
            { id: "orders", label: "Orders & Rentals", icon: <ShoppingCart /> },
            { id: "invoices", label: "Invoices & Payments", icon: <ScrollText /> },
          ].map((item) => (
            <div
              key={item.id}
              className={`h-[50px] w-[80%] flex justify-center items-center gap-2 rounded-md cursor-pointer border-r-4 px-2 shrink-0 transition-all
                ${activePage === item.id 
                  ? (darkMode ? "bg-zinc-800 border-white text-white" : "bg-gray-200 border-black") 
                  : (darkMode ? "bg-transparent border-transparent hover:bg-zinc-800 text-gray-400" : "bg-gray-100 border-transparent hover:bg-gray-200")}`}
              onClick={() => setActivePage(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        {/* Sidebar Footer - Dark Mode Toggle Button */}
        <div className="w-full h-[100px] flex justify-center items-center shrink-0">
          <div 
            onClick={() => setDarkMode(!darkMode)}
            className={`flex w-[80%] h-[50px] justify-center items-center gap-2 rounded-md px-2 cursor-pointer transition-colors
              ${darkMode ? "bg-yellow-500 text-black hover:bg-yellow-400" : "bg-gray-100 hover:bg-black hover:text-white"}`}
          >
             {darkMode ? <SunIcon size={20}/> : <MoonIcon size={20}/>} 
            <div className="font-bold">{darkMode ? "Light Mode" : "Dark Mode"}</div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className={`w-[75%] min-h-screen flex flex-col ${darkMode ? "bg-zinc-950" : "bg-gray-50"}`}>
        
        {/* Top Header */}
        <div className={`w-full h-[100px] flex gap-4 shrink-0 border-b ${darkMode ? "border-zinc-800 bg-zinc-900" : "bg-white"}`}>
          <div className="w-[80%] h-full flex items-center px-4">
            {/* Search Input placeholder */}
          </div>
          <div className="w-[20%] flex justify-center items-center gap-2 px-2">
            <Avatar>
              <AvatarImage src="/avatar.png" alt="User Profile" />
              <AvatarFallback>FT</AvatarFallback>
            </Avatar>
            <span className={`font-bold ${darkMode ? "text-white" : "text-black"}`}>Admin</span>
          </div>
        </div>

        <div className="w-full flex-1 p-4">
          {/* 3. Passing the darkMode prop to your components if they need internal styling */}
          {activePage === "dashboard" && <Dashboard darkMode={darkMode}/>}
          {activePage === "inventory" && <Inventory darkMode={darkMode}/>}
          {activePage === "quotations" && <Quotations darkMode={darkMode}/>}
          {activePage === "orders" && <OrderandRentals darkMode={darkMode}/>}
          {activePage === "invoices" && <Invoices darkMode={darkMode}/>}
        </div>
      </div>
    </main>
  );
}