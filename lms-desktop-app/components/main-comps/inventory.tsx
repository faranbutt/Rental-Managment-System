import { Plus } from "lucide-react";
import { InventorySearch } from "../searchbar/inventory";
import { Button } from "../ui/button";

// Accept darkMode as a prop
export default function Inventory({ darkMode }) {
  return (
    <div className={`w-full flex-1 rounded-xl flex flex-col overflow-hidden transition-colors duration-300 
      ${darkMode ? 'bg-zinc-950 text-white' : 'bg-gray-100 text-black'}`}>
      
      {/* Header Section */}
      <div className="w-full min-h-[120px] md:h-[150px] flex items-center justify-between p-6 md:p-10 shrink-0">
        <div className="flex flex-col">
            <div className="text-xl md:text-2xl font-bold">Inventory Management</div>
            <div className={`text-sm md:text-base ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Manage your rental equipment and items
            </div>
        </div>
        <div className="shrink-0">
            <Button className={`flex items-center gap-2 ${darkMode ? 'bg-white text-black hover:bg-gray-200' : ''}`}>
                <Plus size={18} />
                <span>Add Item</span>
            </Button>
        </div>
      </div>

      {/* Search Section */}
      <div className="w-full p-4 md:px-10 shrink-0">
        <InventorySearch darkMode={darkMode} />
      </div>

      {/* Table Section */}
      <div className="w-full flex-1 p-4 md:p-10 overflow-hidden">
        <div className={`shadow-lg flex flex-col px-4 py-4 rounded-lg overflow-x-auto transition-colors
          ${darkMode ? 'bg-zinc-900 border border-zinc-800' : 'bg-white border-b-2 border-gray-300'}`}>
          
          <div className="text-lg md:text-xl font-bold mb-4">Current Stock</div>
          
          <div className="min-w-[700px]">
            {/* Table Header - 5 Columns */}
            <div className={`grid grid-cols-5 font-semibold pb-2 border-b transition-colors
              ${darkMode ? 'text-gray-400 border-zinc-700' : 'text-gray-700 border-gray-400'}`}>
              <div>Item name</div>
              <div>Category</div>
              <div>Quantity</div>
              <div>Status</div>
              <div>Actions</div>
            </div>

            {/* Table Row - Matching grid-cols-5 */}
            <div className={`grid grid-cols-5 items-center py-4 border-b last:border-0 transition-colors
              ${darkMode ? 'border-zinc-800 hover:bg-zinc-800/50' : 'border-gray-300 hover:bg-gray-50'}`}>
              
              <div className="text-sm md:text-base font-medium">Dining Table</div>
              <div className="text-sm md:text-base">Furniture</div>
              <div className="text-sm md:text-base">24</div>
              
              <div>
                <span className={`font-bold px-3 py-1 rounded-full text-xs md:text-sm inline-block
                  ${darkMode ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-800'}`}>
                  In Stock
                </span>
              </div>

              <div className="text-sm md:text-base flex gap-4">
                <button className={`${darkMode ? 'text-blue-400' : 'text-blue-600'} hover:underline cursor-pointer`}>
                  Edit
                </button>
                <button className={`${darkMode ? 'text-red-400' : 'text-red-500'} hover:underline cursor-pointer`}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}