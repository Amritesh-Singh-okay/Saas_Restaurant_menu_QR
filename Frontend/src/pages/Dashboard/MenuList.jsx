import { useState } from "react";


const MenuList = ({ menu, deleteMenuItem,setEditingItem}) => {

    

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Explore Menu
        </h2>
        <span className="text-gray-500 font-medium">{menu.length} Items</span>
      </div>

      {menu.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl">
          <p className="text-xl text-gray-400 font-medium">Your menu is currently empty</p>
          <p className="text-sm text-gray-400 mt-2">Add your first dish using the form above!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
          {menu.map((item) => (
            <div 
              key={item._id} 
              className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between min-h-55"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="bg-orange-50 text-orange-600 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-widest">
                      {item.category}
                    </span>
                    <h3 className="text-2xl font-bold text-gray-800 mt-2 capitalize">
                      {item.name}
                    </h3>
                  </div>
                  <div className="text-2xl font-bold text-gray-900">
                    ${item.price}
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-6">
                  <div className={`w-2.5 h-2.5 rounded-full ${item.isAvailable ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-red-500'}`}></div>
                  <span className={`text-sm font-medium ${item.isAvailable ? 'text-green-700' : 'text-red-600'}`}>
                    {item.isAvailable ? "In Stock" : "Currently Unavailable"}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-50">
                <div className="flex gap-4">
                  {/* Edit Button */}
                  <button 
                    onClick={() => setEditingItem(item)}
                    className="flex items-center gap-1.5 text-gray-400 hover:text-blue-500 font-medium text-sm transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit
                  </button>

                  {/* Delete Button */}
                  <button 
                    onClick={() => deleteMenuItem(item._id)}
                    className="flex items-center gap-1.5 text-gray-400 hover:text-red-500 font-medium text-sm transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
      {/* {editingItem && (<EditMenuItemForm 
        item={editingItem}
        close={setEditingItem}

      />)} */}
    </div>
  );
};

export default MenuList;