import { useState } from "react";

const MenuList = ({ menu, deleteMenuItem, setEditingItem }) => {

  return (
    <div className="w-full px-6 py-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-extrabold text-[#E5D9B6] tracking-tight">
          Explore Menu
        </h2>
        <span className="text-[#E5D9B6]/70 font-medium">{menu.length} Items</span>
      </div>

      {menu.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-[#40513B] border-2 border-dashed border-[#E5D9B6]/20 rounded-2xl">
          <p className="text-xl text-[#E5D9B6]/70 font-medium">Your menu is currently empty</p>
          <p className="text-sm text-[#E5D9B6]/50 mt-2">Add your first dish using the form on the right!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {menu.map((item) => (
            <div
              key={item._id}
              className="bg-[#40513B] border border-[#E5D9B6]/10 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-[#E67E22]/50 transition-all duration-300 transform flex flex-col justify-between min-h-[12rem]"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="bg-[#628141] text-[#E5D9B6] text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-widest border border-[#E5D9B6]/20">
                      {item.category}
                    </span>
                    <h3 className="text-xl font-bold text-[#E5D9B6] mt-2 capitalize">
                      {item.name}
                    </h3>
                  </div>
                  <div className="text-2xl font-bold text-[#E67E22]">
                    ${item.price}
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-6">
                  <div className={`w-2.5 h-2.5 rounded-full ${item.isAvailable ? 'bg-[#E5D9B6]' : 'bg-[#E67E22]'}`}></div>
                  <span className={`text-sm font-medium ${item.isAvailable ? 'text-[#E5D9B6]' : 'text-[#E67E22]'}`}>
                    {item.isAvailable ? "In Stock" : "Currently Unavailable"}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#E5D9B6]/10">
                <div className="flex gap-4">
                  {/* Edit Button */}
                  <button
                    onClick={() => setEditingItem(item)}
                    className="flex items-center gap-1.5 text-[#E5D9B6]/70 hover:text-[#E67E22] font-medium text-sm transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit
                  </button>

                  {/* Delete Button */}
                  <button
                    onClick={() => deleteMenuItem(item._id)}
                    className="flex items-center gap-1.5 text-[#E5D9B6]/70 hover:text-red-400 font-medium text-sm transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MenuList;