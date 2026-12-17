import { apiFetch } from "../../services/api";
import { useToast } from "../../context/useToast";
import ItemForm from "./ItemForm";

export default function AddMenuItemForm({ categories, save, close }) {
  const toast = useToast();
  async function submit(values) {
    const item = await apiFetch("/api/menu/addMenuItem", {
      method: "POST", body: JSON.stringify(values),
    });
    save(item);
    toast.success("Item added to the menu.");
  }
  return <ItemForm categories={categories} close={close} submit={submit} />;
}
