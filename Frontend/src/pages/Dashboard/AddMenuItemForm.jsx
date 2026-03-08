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
    <div className="max-w-md mx-auto my-8 p-6 bg-white rounded-lg shadow-md border border-gray-200">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Add New Menu Item</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
        
        <div className="flex flex-col">
          <label htmlFor="name" className="text-sm font-semibold text-gray-600 mb-1">Name</label>
          <input
            type="text"
            id='name'
            className="border border-gray-300 rounded-md p-2 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={name}
            required
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="price" className="text-sm font-semibold text-gray-600 mb-1">Price</label>
          <input
            type="number"
            id='price'
            className="border border-gray-300 rounded-md p-2  text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={price}
            required
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="category" className="text-sm font-semibold text-gray-600 mb-1">Category</label>
          <input
            type="text"
            id='category'
            className="border border-gray-300 rounded-md p-2  text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={category}
            required
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>

        <button 
          type="submit" 
          className="mt-2 bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
        >
          Submit Item
        </button>
      </form>
    </div>
  )
}

export default AddMenuItemForm
