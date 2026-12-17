import { useState } from "react";
import { Dialog, DishArt, Icon, Notice } from "../../components/UI";
import Search from "../../components/Search";
import useMenuSearch from "../../components/useMenuSearch";
import { money } from "../../components/format";
import { useToast } from "../../context/useToast";
import { apiFetch } from "../../services/api";
import StaffFilters from "./StaffFilters";

function DeleteItem({ item, remove, close }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const toast = useToast();
  async function confirm() {
    setBusy(true);
    try {
      await apiFetch("/api/menu/deleteMenuItem/" + item._id, { method: "DELETE" });
      remove(item._id);
      toast.success("Item removed from the menu.");
      close();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }
  return (
    <Dialog title="Delete item?" close={close} busy={busy}>
      <div className="stack">
        <div className="delete-item">
          <DishArt item={item} />
          <p>This will permanently remove <strong>{item.name}</strong> from your menu.</p>
        </div>
        <Notice>{error}</Notice>
        <div className="staff-actions">
          <button className="pill" onClick={close} disabled={busy}>Cancel</button>
          <button className="btn" onClick={confirm} disabled={busy}>{busy ? "Deleting…" : "Delete item"}</button>
        </div>
      </div>
    </Dialog>
  );
}

function MenuRow({ item, update, edit, onDelete }) {
  const [busy, setBusy] = useState(false);
  const toast = useToast();

  async function toggleAvailability() {
    setBusy(true);
    try {
      const data = await apiFetch("/api/menu/updateMenuItem/" + item._id, {
        method: "PUT", body: JSON.stringify({ isAvailable: !item.isAvailable }),
      });
      update(data.item);
      toast.success(data.item.name + (data.item.isAvailable ? " is available." : " is sold out."));
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="item-row">
      <DishArt item={item} />
      <div className="item-name"><h3>{item.name}</h3><small>{item.category || "Other"}</small></div>
      <strong>{money(item.price)}</strong>
      <div className="item-controls">
        <button className="stock-switch" role="switch" aria-checked={item.isAvailable}
          aria-label={item.name + " available to order"} disabled={busy}
          title={item.isAvailable ? "Mark sold out" : "Make available"} onClick={toggleAvailability}>
          <span aria-hidden="true" />
          {busy ? "Saving…" : item.isAvailable ? "Available" : "Sold out"}
        </button>
        <div className="item-actions">
          <button className="icon-button" disabled={busy} aria-label={"Edit " + item.name}
            title="Edit" onClick={() => edit(item)}><Icon name="edit" size={18} /></button>
          <button className="icon-button" disabled={busy} aria-label={"Delete " + item.name}
            title="Delete" onClick={() => onDelete(item)}><Icon name="trash" size={18} /></button>
        </div>
      </div>
    </article>
  );
}

export default function MenuList({ menu, edit, update, remove }) {
  const [deleting, setDeleting] = useState(null);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const matching = useMenuSearch(menu, search);
  const soldOut = matching.filter(item => !item.isAvailable);
  const results = filter === "all" ? matching : soldOut;

  return (
    <section className="paper inventory">
      <h2 className="sr-only">Menu items</h2>
      <div className="split inventory-tools">
        <StaffFilters label="Filter menu items" value={filter} onChange={setFilter} options={[
          { id: "all", label: "All items", count: matching.length },
          { id: "sold", label: "Sold out", count: soldOut.length },
        ]} />
        <Search query={query} onChange={setQuery} />
      </div>
      {!results.length && (
        <div className="filter-empty">
          <p role="status">{search ? "No items match your search." : "Everything is available."}</p>
          <button className="text-link" onClick={() => { setQuery(""); setFilter("all"); }}>Show all items</button>
        </div>
      )}
      {results.map(item => (
        <MenuRow key={item._id} item={item} update={update} edit={edit} onDelete={setDeleting} />
      ))}
      {deleting && <DeleteItem item={deleting} remove={remove} close={() => setDeleting(null)} />}
    </section>
  );
}
