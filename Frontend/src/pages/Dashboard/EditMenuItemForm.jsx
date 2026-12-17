import { apiFetch } from "../../services/api";
import { useToast } from "../../context/useToast";
import ItemForm from "./ItemForm";

export default function EditMenuItemForm({ categories, item, save, close }) {
  const toast = useToast();
  async function submit(values) {
    const data = await apiFetch("/api/menu/updateMenuItem/" + item._id, {
      method: "PUT", body: JSON.stringify(values),
    });
    save(data.item);
    toast.success("Changes saved.");
  }
  return <ItemForm categories={categories} item={item} close={close} submit={submit} />;
}
