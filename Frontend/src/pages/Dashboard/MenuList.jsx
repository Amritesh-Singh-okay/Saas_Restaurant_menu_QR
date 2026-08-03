
import { useState } from "react";
import { MenuItemSkeleton } from "../../components/Skeleton";

const MenuList = ({ menu, loading, deleteMenuItem, setEditingItem }) => {
  const [itemToDelete, setItemToDelete] = useState(null);

  const confirmDelete = () => {
    if (itemToDelete) {
      deleteMenuItem(itemToDelete._id);
      setItemToDelete(null);
    }
  };

  return (
    <div className="w-full p-6 sm:p-8 bg-[#E5D9B6]">
      <div className="flex justify-between items-center mb-8 border-b-[3px] border-[#2F3D2B] pb-4">
        <h2 className="text-3xl font-black text-[#2F3D2B] tracking-tight uppercase">
          Explore Menu
        </h2>
        <span className="text-[#E5D9B6] bg-[#2F3D2B] px-3 py-1 font-black text-sm rounded-md shadow-[2px_2px_0px_#628141]">{loading ? "..." : menu.length} Items</span>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <MenuItemSkeleton />
          <MenuItemSkeleton />
          <MenuItemSkeleton />
          <MenuItemSkeleton />
        </div>
      ) : menu.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-gradient-to-br from-[#628141] to-[#40513B] border-[3px] border-[#2F3D2B] shadow-inner rounded-xl px-4 text-center">
          <p className="text-xl sm:text-2xl text-[#E5D9B6] font-black uppercase tracking-wider">Your menu is currently empty</p>
          <p className="text-sm sm:text-base text-[#E5D9B6]/80 mt-2 font-medium">Add your first dish using the form on the right!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {menu.map((item) => (
            <div
              key={item._id}
              className="bg-gradient-to-br from-[#628141] to-[#40513B] border-[3px] border-[#2F3D2B] rounded-xl p-6 shadow-[4px_4px_0px_#2F3D2B] hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[6px_6px_0px_#2F3D2B] transition-all flex flex-col justify-between min-h-48 group"
            >
              <div>
                <div className="flex justify-between items-start mb-4 gap-4">
                  <div>
                    <span className="bg-[#E5D9B6] text-[#2F3D2B] text-[10px] font-black px-2.5 py-1 rounded uppercase tracking-widest border-[2px] border-[#2F3D2B] shadow-[2px_2px_0px_#2F3D2B]">
                      {item.category}
                    </span>
                    <h3 className="text-2xl font-black text-[#E5D9B6] mt-4 capitalize drop-shadow-[1px_1px_0px_#2F3D2B]">
                      {item.name}
                    </h3>
                  </div>
                  <div className="text-2xl font-black text-[#E67E22] drop-shadow-[1px_1px_0px_#2F3D2B]">
                    ₹{item.price}
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-6">
                  <div className={`w-3 h-3 border-2 border-[#2F3D2B] rounded-full ${item.isAvailable ? 'bg-[#E5D9B6]' : 'bg-[#E67E22] animate-pulse'}`}></div>
                  <span className={`text-sm font-bold uppercase tracking-wider ${item.isAvailable ? 'text-[#E5D9B6]' : 'text-[#E67E22]'}`}>
                    {item.isAvailable ? "In Stock" : "Sold Out"}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between mt-auto pt-4 border-t-[3px] border-[#2F3D2B]/20">
                <div className="flex gap-4">
                  {/* Edit Button */}
                  <button
                    onClick={() => setEditingItem(item)}
                    className="flex items-center gap-1.5 text-[#E5D9B6] hover:text-[#E67E22] font-black text-sm uppercase tracking-wide transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit
                  </button>

                  {/* Delete Button */}
                  <button
                    onClick={() => setItemToDelete(item)}
                    className="flex items-center gap-1.5 text-[#E5D9B6] hover:text-red-400 font-black text-sm uppercase tracking-wide transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {itemToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-[#2F3D2B]/80 backdrop-blur-sm"
            onClick={() => setItemToDelete(null)}
          />
          <div className="relative bg-[#E5D9B6] border-[3px] border-[#2F3D2B] shadow-[8px_8px_0px_#2F3D2B] rounded-2xl p-6 sm:p-8 max-w-md w-full text-center z-10 flex flex-col gap-6">
            <div className="w-16 h-16 bg-[#e74c3c]/10 border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] rounded-full flex items-center justify-center mx-auto text-[#e74c3c]">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>
            <div>
              <h3 className="text-2xl font-black text-[#2F3D2B] uppercase tracking-wide">Delete Menu Item?</h3>
              <p className="text-sm font-bold text-[#2F3D2B]/80 mt-2">
                Are you sure you want to remove <span className="text-[#e74c3c] uppercase font-black">"{itemToDelete.name}"</span> from your menu?
              </p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setItemToDelete(null)}
                className="flex-1 bg-[#E5D9B6] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] text-[#2F3D2B] font-black py-3 rounded-xl hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#2F3D2B] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all uppercase tracking-wide text-sm"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 bg-[#e74c3c] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] text-white font-black py-3 rounded-xl hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#2F3D2B] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all uppercase tracking-wide text-sm"
              >
                Delete Dish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuList;