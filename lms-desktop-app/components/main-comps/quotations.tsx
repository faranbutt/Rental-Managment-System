'use client'
import { FileText, Clock, CheckCircle, TrendingUp, Plus } from "lucide-react";
import { InputGroupDemo } from "../searchbar/searchbar";
import { Button } from "../ui/button";

// Accept darkMode as a prop
export default function Quotations({ darkMode }) {
  return (
    <div className={`w-full flex-1 rounded-xl flex flex-col overflow-hidden transition-colors duration-300 
      ${darkMode ? 'bg-zinc-950 text-white' : 'bg-gray-100 text-black'}`}>
      
      {/* Header Section */}
      <div className="w-full min-h-[120px] md:h-[150px] flex items-center justify-between p-6 md:p-10 shrink-0">
        <div className="flex flex-col">
            <div className="text-xl md:text-2xl font-bold">Quotations</div>
            <div className={`text-sm md:text-base ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Manage and track customer quotes
            </div>
        </div>
        <div className="shrink-0">
            <Button className={`flex items-center gap-2 ${darkMode ? 'bg-white text-black hover:bg-gray-200' : ''}`}>
                <Plus size={18} />
                <span>New Quote</span>
            </Button>
        </div>
      </div>

      {/* Stats Section */}
      <div className="w-full flex flex-col md:flex-row items-center justify-between px-4 md:px-10 gap-4 shrink-0">
        {[
          { label: "Total Quotes", value: "156", icon: FileText },
          { label: "Pending", value: "12", icon: Clock },
          { label: "Approved", value: "134", icon: CheckCircle },
          { label: "Total Value", value: "$12,450", icon: TrendingUp },
        ].map((stat, index) => (
          <div 
            key={index} 
            className={`w-full md:flex-1 h-[100px] rounded-xl flex gap-3 items-center justify-center shadow-sm p-4 transition-colors
              ${darkMode ? 'bg-zinc-900 border border-zinc-800' : 'bg-white'}`}
          >
            <div className="flex flex-col">
              <div className={`text-xs md:text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{stat.label}</div>
              <div className="text-base md:text-lg font-bold">{stat.value}</div>
            </div>
            <stat.icon size={32} className={`${darkMode ? 'text-zinc-700' : 'text-gray-300'} ml-auto md:ml-0`} />
          </div>
        ))}
      </div>
      
      {/* Search Bar Row */}
      <div className="w-full p-4 md:p-10 pb-0 shrink-0">
        <InputGroupDemo darkMode={darkMode} />
      </div>

      {/* Quotations Table */}
      <div className="w-full flex-1 p-4 md:p-10 overflow-hidden">
        <div className={`shadow-lg flex flex-col px-4 py-4 rounded-lg overflow-x-auto transition-colors
          ${darkMode ? 'bg-zinc-900 border border-zinc-800' : 'bg-white border-b-2 border-gray-300'}`}>
          <div className="text-lg md:text-xl font-bold mb-4">Recent Quotations</div>
          
          <div className="min-w-[700px]">
            {/* Table Header */}
            <div className={`grid grid-cols-5 font-semibold pb-2 border-b transition-colors
              ${darkMode ? 'text-gray-400 border-zinc-700' : 'text-gray-700 border-gray-400'}`}>
              <div>Quote Id</div>
              <div>Customer</div>
              <div>Date</div>
              <div>Status</div>
              <div>Actions</div>
            </div>

            {/* Row 1 - Accepted */}
            <div className={`grid grid-cols-5 items-center py-3 border-b last:border-0 transition-colors
              ${darkMode ? 'border-zinc-800 hover:bg-zinc-800/50' : 'border-gray-300 hover:bg-gray-50'}`}>
              <div className="text-sm md:text-base font-medium">QT-001</div>
              <div className="text-sm md:text-base">John Doe</div>
              <div className="text-sm md:text-base">Oct 24, 2024</div>
              <div>
                <span className={`font-bold px-3 py-1 rounded-full text-xs md:text-sm inline-block
                  ${darkMode ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-800'}`}>
                  Accepted
                </span>
              </div>
              <div className="text-sm md:text-base flex gap-4">
                <button className={`${darkMode ? 'text-blue-400' : 'text-blue-600'} hover:underline cursor-pointer`}>View</button>
                <button className={`${darkMode ? 'text-gray-400' : 'text-gray-500'} hover:underline cursor-pointer`}>Edit</button>
              </div>
            </div>

            {/* Row 2 - Pending */}
            <div className={`grid grid-cols-5 items-center py-3 border-b last:border-0 transition-colors
              ${darkMode ? 'border-zinc-800 hover:bg-zinc-800/50' : 'border-gray-300 hover:bg-gray-50'}`}>
              <div className="text-sm md:text-base font-medium">QT-002</div>
              <div className="text-sm md:text-base">Corporate Event Inc.</div>
              <div className="text-sm md:text-base">Oct 26, 2024</div>
              <div>
                <span className={`font-bold px-3 py-1 rounded-full text-xs md:text-sm inline-block
                  ${darkMode ? 'bg-amber-900/30 text-amber-400' : 'bg-yellow-100 text-yellow-700'}`}>
                  Pending
                </span>
              </div>
              <div className="text-sm md:text-base flex gap-4">
                <button className={`${darkMode ? 'text-blue-400' : 'text-blue-600'} hover:underline cursor-pointer`}>View</button>
                <button className={`${darkMode ? 'text-gray-400' : 'text-gray-500'} hover:underline cursor-pointer`}>Edit</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}