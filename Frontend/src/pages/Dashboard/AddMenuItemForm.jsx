import { useState } from "react"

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
      res = await fetch('http://localhost:5000/api/menu/addMenuItem', {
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
    <div className="flex-1 w-full mx-auto p-6 flex flex-col justify-center">
      <h2 className="text-xl font-bold mb-4 text-[#E5D9B6] text-center">Add New Menu Item</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {error && <p className="text-[#E67E22] text-sm font-medium text-center">{error}</p>}

        <div className="flex flex-col">
          <label htmlFor="name" className="text-sm font-semibold text-[#E5D9B6] mb-1">Name</label>
          <input
            type="text"
            id='name'
            className="border border-[#E5D9B6]/30 bg-[#40513B] rounded-md p-2 text-[#E5D9B6] focus:outline-none focus:border-[#E67E22] focus:ring-1 focus:ring-[#E67E22]"
            value={name}
            required
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="price" className="text-sm font-semibold text-[#E5D9B6] mb-1">Price</label>
          <input
            type="number"
            id='price'
            className="border border-[#E5D9B6]/30 bg-[#40513B] rounded-md p-2 text-[#E5D9B6] focus:outline-none focus:border-[#E67E22] focus:ring-1 focus:ring-[#E67E22]"
            value={price}
            required
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="category" className="text-sm font-semibold text-[#E5D9B6] mb-1">Category</label>
          <input
            type="text"
            id='category'
            className="border border-[#E5D9B6]/30 bg-[#40513B] rounded-md p-2 text-[#E5D9B6] focus:outline-none focus:border-[#E67E22] focus:ring-1 focus:ring-[#E67E22]"
            value={category}
            required
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="mt-4 bg-[#E67E22] text-[#40513B] font-bold py-2 px-4 rounded-md hover:bg-orange-500 transition-colors w-full"
        >
          Submit Item
        </button>
      </form>
    </div>
  )
}

export default AddMenuItemForm
