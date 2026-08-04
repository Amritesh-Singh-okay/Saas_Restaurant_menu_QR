import { useState } from "react"
import { apiFetch } from "../../services/api"
import { useToast } from "../../context/ToastContext"

const EditMenuItemForm = ({ item, close, updatedItem }) => {

    const [name, setName] = useState(item.name)
    const [price, setPrice] = useState(item.price)
    const [category, setCategory] = useState(item.category)
    const [isAvailable, setIsAvailable] = useState(item.isAvailable)
    const [error, setError] = useState("")
    const [saving, setSaving] = useState(false)
    const toast = useToast()

    const handleSubmit = async (e) => {
        setError("")
        e.preventDefault();
        setSaving(true);
        try {
            const data = await apiFetch(`/api/menu/updateMenuItem/${item._id}`, {
                method: 'PUT',
                body: JSON.stringify({ name, price, category, isAvailable }),
            });
            toast.success("Menu item updated!")
            updatedItem(data.item)
            close(null)
        } catch (err) {
            setError(err.message || "Request failed")
            toast.error(err.message || "Failed to update item")
            setSaving(false);
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex font-sans tracking-wide">

            <div
                className="absolute inset-0 bg-[#2F3D2B]/80 backdrop-blur-sm"
                onClick={() => close(null)}
            />

            <div className="relative ml-auto w-full max-w-md h-full bg-[#E5D9B6] shadow-[-8px_0px_0px_#2F3D2B] border-l-[3px] border-[#2F3D2B] p-8 overflow-y-auto flex flex-col">

                <div className="border-b-[3px] border-[#2F3D2B] pb-4 mb-6 flex justify-between items-center">
                   <h2 className="text-2xl text-[#2F3D2B] font-black uppercase tracking-wider">Edit Item</h2>
                   <button onClick={() => close(null)} className="w-8 h-8 flex items-center justify-center bg-[#E5D9B6] border-[3px] border-[#2F3D2B] text-[#2F3D2B] font-black shadow-[2px_2px_0px_#2F3D2B] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#2F3D2B] transition-all rounded">
                       X
                   </button>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-6 flex-1">

                    {error && (
                        <p className="bg-red-500/10 border-2 border-red-500 text-red-600 p-2 rounded-lg text-sm text-center font-bold shadow-[2px_2px_0px_#ef4444]">{error}</p>
                    )}

                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-black text-[#2F3D2B] uppercase tracking-wider">Name</label>
                        <input
                            className="w-full bg-gradient-to-br from-[#628141] to-[#40513B] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] text-[#E5D9B6] rounded-lg px-4 py-3 font-medium focus:outline-none focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-[2px_2px_0px_#2F3D2B] transition-all"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-black text-[#2F3D2B] uppercase tracking-wider">Price</label>
                        <input
                            type="number"
                            className="w-full bg-gradient-to-br from-[#628141] to-[#40513B] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] text-[#E5D9B6] rounded-lg px-4 py-3 font-medium focus:outline-none focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-[2px_2px_0px_#2F3D2B] transition-all"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-black text-[#2F3D2B] uppercase tracking-wider">Category</label>
                        <input
                            className="w-full bg-gradient-to-br from-[#628141] to-[#40513B] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] text-[#E5D9B6] rounded-lg px-4 py-3 font-medium focus:outline-none focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-[2px_2px_0px_#2F3D2B] transition-all"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        />
                    </div>

                    <div className="flex items-center gap-3 mt-2 bg-gradient-to-br from-[#628141] to-[#40513B] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] p-4 rounded-xl cursor-pointer" onClick={() => setIsAvailable(!isAvailable)}>
                        <div className={`w-6 h-6 border-[3px] border-[#2F3D2B] rounded bg-[#E5D9B6] flex items-center justify-center`}>
                           {isAvailable && <div className="w-3 h-3 bg-[#2F3D2B]"></div>}
                        </div>
                        <span className="text-sm font-black text-[#E5D9B6] uppercase tracking-wider select-none">Available in Menu</span>
                    </div>

                    <div className="flex gap-4 mt-auto pt-6">
                        <button
                            type="submit"
                            disabled={saving}
                            className="flex-1 bg-[#E67E22] border-[3px] border-[#2F3D2B] shadow-[4px_4px_0px_#2F3D2B] text-[#2F3D2B] font-black text-lg px-4 py-3 rounded-xl hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#2F3D2B] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all uppercase tracking-wide disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {saving ? (
                                <>
                                    <svg className="animate-spin h-5 w-5 text-[#2F3D2B]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    <span>Saving Updates...</span>
                                </>
                            ) : (
                                "Save Updates"
                            )}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    )
}

export default EditMenuItemForm
