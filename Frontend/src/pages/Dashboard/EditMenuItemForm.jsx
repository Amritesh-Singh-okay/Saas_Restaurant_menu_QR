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
                className="absolute inset-0 bg-black/40"
                onClick={() => close(null)}
            />


            <div className="relative ml-auto w-full max-w-md h-full bg-white shadow-xl p-8 overflow-y-auto">

                <h2 className="text-2xl text-black font-bold mb-6">Edit Menu Item</h2>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                    {error && (
                        <p className="text-red-500 text-sm">{error}</p>
                    )}

                    <div>
                        <label className="text-sm text-gray-600">Name</label>
                        <input
                            className="w-full border text-black rounded-lg px-3 py-2 mt-1"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="text-sm text-gray-600">Price</label>
                        <input
                            type="number"
                            className="w-full border text-black rounded-lg px-3 py-2 mt-1"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="text-sm text-gray-600">Category</label>
                        <input
                            className="w-full border text-black rounded-lg px-3 py-2 mt-1"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        />
                    </div>

                    <div className="flex items-center gap-2 mt-2">
                        <input
                            type="checkbox"
                            checked={isAvailable}
                            onChange={(e) => setIsAvailable(e.target.checked)}
                        />
                        <span className="text-sm text-gray-700">Available</span>
                    </div>

                    <div className="flex gap-3 mt-6">
                        <button
                            type="submit"
                            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
                        >
                            Save
                        </button>

                        <button
                            type="button"
                            onClick={() => close(null)}
                            className="bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300"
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
