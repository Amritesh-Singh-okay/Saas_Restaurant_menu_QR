import { useState } from "react"

const EditMenuItemForm = ({ item, close, updatedItem }) => {

    const [name, setName] = useState(item.name)
    const [price, setPrice] = useState(item.price)
    const [category, setCategory] = useState(item.category)
    const [isAvailable, setIsAvailable] = useState(item.isAvailable)
    const [error, setError] = useState("")

    const handleSubmit = async (e) => {
        setError("")
        e.preventDefault();
        let res
        try {
            const token = localStorage.getItem("token")
            res = await fetch(`http://localhost:5000/api/menu/updateMenuItem/${item._id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ name, price, category, isAvailable }),
            })
            const data = await res.json()
            if (!res.ok) {
                return setError(data.message || "Something went wrong")
            }
            updatedItem(data.item)
            close(null)
        } catch (error) {
            setError("Request failed")
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex">

            <div
                className="absolute inset-0 bg-black/60"
                onClick={() => close(null)}
            />

            <div className="relative ml-auto w-full max-w-md h-full bg-[#628141] shadow-xl border-l border-[#E5D9B6]/10 p-8 overflow-y-auto">

                <h2 className="text-2xl text-[#E5D9B6] font-bold mb-6">Edit Menu Item</h2>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                    {error && (
                        <p className="text-[#E67E22] text-sm">{error}</p>
                    )}

                    <div>
                        <label className="text-sm text-[#E5D9B6]">Name</label>
                        <input
                            className="w-full bg-[#40513B] border border-[#E5D9B6]/30 text-[#E5D9B6] rounded-lg px-3 py-2 mt-1 focus:outline-none focus:border-[#E67E22] focus:ring-1 focus:ring-[#E67E22]"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="text-sm text-[#E5D9B6]">Price</label>
                        <input
                            type="number"
                            className="w-full bg-[#40513B] border border-[#E5D9B6]/30 text-[#E5D9B6] rounded-lg px-3 py-2 mt-1 focus:outline-none focus:border-[#E67E22] focus:ring-1 focus:ring-[#E67E22]"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="text-sm text-[#E5D9B6]">Category</label>
                        <input
                            className="w-full bg-[#40513B] border border-[#E5D9B6]/30 text-[#E5D9B6] rounded-lg px-3 py-2 mt-1 focus:outline-none focus:border-[#E67E22] focus:ring-1 focus:ring-[#E67E22]"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        />
                    </div>

                    <div className="flex items-center gap-2 mt-2">
                        <input
                            type="checkbox"
                            checked={isAvailable}
                            onChange={(e) => setIsAvailable(e.target.checked)}
                            className="w-4 h-4 cursor-pointer accent-[#E67E22]"
                        />
                        <span className="text-sm text-[#E5D9B6]">Available</span>
                    </div>

                    <div className="flex gap-3 mt-6">
                        <button
                            type="submit"
                            className="flex-1 bg-[#E67E22] text-[#40513B] font-bold px-4 py-2 rounded-lg hover:bg-orange-500 focus:outline-none transition-colors"
                        >
                            Save
                        </button>

                        <button
                            type="button"
                            onClick={() => close(null)}
                            className="flex-1 bg-[#40513B] text-[#E5D9B6] border border-[#E5D9B6]/30 font-bold px-4 py-2 rounded-lg hover:bg-opacity-80 transition-colors"
                        >
                            Cancel
                        </button>
                    </div>

                </form>
            </div>
        </div>
    )
}

export default EditMenuItemForm
