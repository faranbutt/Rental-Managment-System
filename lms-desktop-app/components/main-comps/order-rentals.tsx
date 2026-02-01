'use client'
import { Plus, Eye, Pencil, Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import { OrderandRentalsSearch } from "../searchbar/orderandrentals";

// Accept darkMode as a prop
export default function OrderRentals({ darkMode }) {
  return (
    <div className={`w-full flex-1 rounded-xl flex flex-col overflow-hidden transition-colors duration-300 
      ${darkMode ? 'bg-zinc-950 text-white' : 'bg-gray-100 text-black'}`}>
      
      {/* HEADER SECTION */}
      <div className="w-full min-h-[120px] md:h-[150px] flex items-center justify-between p-6 md:p-10 shrink-0">
        <div className="flex flex-col">
            <div className="text-xl md:text-2xl font-bold">Order & Rentals</div>
            <div className={`text-sm md:text-base ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Manage all your rental orders
            </div>
        </div>
        <div className="shrink-0">
            <Button className={`flex items-center gap-2 ${darkMode ? 'bg-white text-black hover:bg-gray-200' : ''}`}>
                <Plus size={18} />
                <span>New Order</span>
            </Button>
        </div>
      </div>

      {/* SEARCH SECTION */}
      <div className="w-full p-4 md:px-10 shrink-0">
        <OrderandRentalsSearch darkMode={darkMode} />
      </div>

      {/* TABLE SECTION */}
      <div className="w-full flex-1 p-4 md:p-10 overflow-hidden">
        <div className={`shadow-lg flex flex-col px-4 py-4 rounded-lg overflow-x-auto transition-colors
          ${darkMode ? 'bg-zinc-900 border border-zinc-800' : 'bg-white border-b-2 border-gray-300'}`}>
          
          <div className="text-lg md:text-xl font-bold mb-4">Recent Orders</div>
          
          <div className="min-w-[1000px]">
            
            {/* TABLE HEADER - 7 COLUMNS */}
            <div className={`grid grid-cols-7 font-semibold pb-3 border-b transition-colors
              ${darkMode ? 'text-gray-400 border-zinc-700' : 'text-gray-700 border-gray-400'}`}>
              <div>Order Id</div>
              <div>Client</div>
              <div>Items</div>
              <div>Amount</div>
              <div>Status</div>
              <div>Date</div>
              <div className="text-center">Actions</div>
            </div>

            {/* TABLE ROW - Match grid-cols-7 */}
            <div className={`grid grid-cols-7 items-center py-4 border-b last:border-0 transition-colors
              ${darkMode ? 'border-zinc-800 hover:bg-zinc-800/50' : 'border-gray-100 hover:bg-gray-50'}`}>
              
              <div className="text-sm md:text-base font-medium">ORD-001</div>
              <div className="text-sm md:text-base">John Doe</div>
              <div className="text-sm md:text-base">5 Items</div>
              <div className="text-sm md:text-base font-semibold">$2,450</div>
              
              {/* Status Badge with Dark Mode Logic */}
              <div>
                <span className={`font-bold px-3 py-1 rounded-full text-xs transition-colors
                  ${darkMode ? 'bg-amber-900/30 text-amber-400' : 'bg-yellow-100 text-yellow-800'}`}>
                  Pending
                </span>
              </div>
              
              <div className={`text-sm md:text-base ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>2024-01-05</div>
              
              {/* Actions Section */}
              <div className="flex items-center justify-center gap-3">
                <button 
                  className={`p-1.5 rounded-md transition-colors ${darkMode ? 'hover:bg-zinc-800 text-blue-400' : 'hover:bg-blue-50 text-blue-600'}`} 
                  title="View"
                >
                  <Eye size={18} />
                </button>
                <button 
                  className={`p-1.5 rounded-md transition-colors ${darkMode ? 'hover:bg-zinc-800 text-gray-400' : 'hover:bg-gray-50 text-gray-600'}`} 
                  title="Edit"
                >
                  <Pencil size={18} />
                </button>
                <button 
                  className={`p-1.5 rounded-md transition-colors ${darkMode ? 'hover:bg-zinc-800 text-red-400' : 'hover:bg-red-50 text-red-500'}`} 
                  title="Delete"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}