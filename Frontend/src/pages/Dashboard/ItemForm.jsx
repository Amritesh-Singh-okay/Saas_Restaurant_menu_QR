import { useState } from "react";
import { Dialog, DishArt, Notice } from "../../components/UI";

export default function ItemForm({ item, categories, close, submit }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [name, setName] = useState(item?.name || "");
  const [category, setCategory] = useState(item?.category || "");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (!name.trim() || !category.trim()) return setError("Enter a dish name and category.");
    const values = { name: name.trim(), price: Number(form.get("price")), category: category.trim() };
    if (item) values.isAvailable = form.has("available");
    setSaving(true);
    try {
      await submit(values);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <Dialog title={item ? "Edit item" : "Add menu item"} close={close} busy={saving}>
      <form className="stack item-form" onSubmit={handleSubmit}>
        <Notice>{error}</Notice>
        <div className="name-preview">
          <DishArt item={{ name, category }} />
          <div>
            <label htmlFor="name">Item name</label>
            <div className="field">
              <input id="name" name="name" placeholder="Margherita Pizza" value={name}
                onChange={event => setName(event.target.value)} required />
            </div>
          </div>
        </div>
        <div>
          <label htmlFor="price">Price</label>
          <div className="field">₹<input type="number" inputMode="decimal" min="0.01" step="0.01"
            id="price" name="price" placeholder="299" defaultValue={item?.price} required /></div>
        </div>
        <div>
          <label htmlFor="category">Category</label>
          <div className="field">
            <input id="category" name="category" placeholder="Main course" list="menu-categories"
              value={category} onChange={event => setCategory(event.target.value)} required />
          </div>
          <datalist id="menu-categories">
            {categories.map(value => <option key={value} value={value} />)}
          </datalist>
        </div>
        {item && <label className="availability"><input type="checkbox" name="available" defaultChecked={item.isAvailable} /> Available to order</label>}
        <button className="btn" disabled={saving}>{saving ? "Saving…" : item ? "Save changes" : "Add item"}</button>
      </form>
    </Dialog>
  );
}
