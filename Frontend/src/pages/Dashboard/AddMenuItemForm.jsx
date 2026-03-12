import { useState } from "react"
import { API } from "../../config/api"

const AddMenuItemForm = ({ addMenuItems }) => {
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [category, setCategory] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("")
    let res
    try {
      const token = localStorage.getItem("token")
      res = await fetch(`${API}/api/menu/addMenuItem`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ name, price, category }),
      })
    } catch (error) {
      setError("Something went wrong :")
      return
    }
    const data = await res.json()
    if (!res.ok) {
      return setError(data.message || "Something went wrong")
    }
    addMenuItems(data)
    setName("")
    setPrice("")
    setCategory("")
  }
  return (
    <div className="flex-1 w-full mx-auto p-8 flex flex-col justify-center bg-[#E5D9B6]">
      <div className="border-b-[3px] border-[#2F3D2B] pb-4 mb-6">
        <h2 className="text-2xl font-black text-[#2F3D2B] text-center uppercase tracking-wider">Add Menu Item</h2>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {error && <p className="bg-red-500/10 border-2 border-red-500 text-red-600 p-2 rounded-lg text-sm text-center font-bold shadow-[2px_2px_0px_#ef4444]">{error}</p>}

        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm font-black text-[#2F3D2B] uppercase tracking-wider">Name</label>
          <input
            type="text"
            id='name'
            className="w-full bg-gradient-to-br from-[#628141] to-[#40513B] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] rounded-lg px-4 py-3 text-[#E5D9B6] font-medium placeholder-[#E5D9B6]/60 focus:outline-none focus:translate-y-[2px] focus:translate-x-[2px] focus:shadow-[2px_2px_0px_#2F3D2B] transition-all"
            value={name}
            required
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="price" className="text-sm font-black text-[#2F3D2B] uppercase tracking-wider">Price</label>
          <input
            type="number"
            id='price'
            className="w-full bg-gradient-to-br from-[#628141] to-[#40513B] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] rounded-lg px-4 py-3 text-[#E5D9B6] font-medium placeholder-[#E5D9B6]/60 focus:outline-none focus:translate-y-[2px] focus:translate-x-[2px] focus:shadow-[2px_2px_0px_#2F3D2B] transition-all"
            value={price}
            required
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="category" className="text-sm font-black text-[#2F3D2B] uppercase tracking-wider">Category</label>
          <input
            type="text"
            id='category'
            className="w-full bg-gradient-to-br from-[#628141] to-[#40513B] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] rounded-lg px-4 py-3 text-[#E5D9B6] font-medium placeholder-[#E5D9B6]/60 focus:outline-none focus:translate-y-[2px] focus:translate-x-[2px] focus:shadow-[2px_2px_0px_#2F3D2B] transition-all"
            value={category}
            required
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="mt-6 w-full bg-[#E67E22] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] text-[#2F3D2B] font-black text-lg py-3 px-4 rounded-xl hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#2F3D2B] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all uppercase tracking-wide"
        >
          Submit Item
        </button>
      </form>
    </div>
  )
}

export default AddMenuItemForm
