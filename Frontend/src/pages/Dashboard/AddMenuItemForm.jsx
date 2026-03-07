import { useState } from "react"

const AddMenuItemForm = ({ addMenuItems }) => {
  const [name, setName] = useState("")
  const [price, setPrice] = useState(0)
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
    <div>
      <form onSubmit={handleSubmit}>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <label htmlFor="name">name</label>
        <input
          type="text"
          id='name'
          value={name}
          required
          onChange={(e) => setName(e.target.value)}
        />
        <label htmlFor="price">price</label>
        <input
          type="number"
          id='price'
          value={price}
          required
          onChange={(e) => setPrice(e.target.value)}
        />
        <label htmlFor="category">category</label>
        <input
          type="text"
          id='category'
          value={category}
          required
          onChange={(e) => setCategory(e.target.value)}
        />
        <button type="submit">submit</button>
      </form>
    </div>
  )
}

export default AddMenuItemForm
