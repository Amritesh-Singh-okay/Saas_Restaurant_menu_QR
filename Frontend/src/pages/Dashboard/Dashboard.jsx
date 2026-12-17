import { useEffect, useRef, useState } from "react";
import QRCode from "react-qr-code";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../components/DashboardLayout";
import { Empty, Icon } from "../../components/UI";
import { MenuItemSkeleton } from "../../components/Skeleton";
import { apiFetch } from "../../services/api";
import { useAuth } from "../../context/useAuth";
import MenuList from "./MenuList";
import AddMenuItemForm from "./AddMenuItemForm";
import EditMenuItemForm from "./EditMenuItemForm";

function MenuCode({ path }) {
  const ref = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const baseURL = (import.meta.env.VITE_APP_URL || window.location.origin).replace(/\/$/, "");
  const url = baseURL + path;
  function download() {
    // Include the four-module quiet zone in the downloaded artwork too.
    const svg = ref.current.querySelector("svg").cloneNode(true);
    const size = svg.viewBox.baseVal.width + 8;
    svg.setAttribute("viewBox", "-4 -4 " + size + " " + size);
    const paper = document.createElementNS(svg.namespaceURI, "rect");
    paper.setAttribute("x", "-4");
    paper.setAttribute("y", "-4");
    paper.setAttribute("width", size);
    paper.setAttribute("height", size);
    paper.setAttribute("fill", "#fff");
    svg.prepend(paper);
    const link = document.createElement("a");
    const source = new XMLSerializer().serializeToString(svg);
    link.href = URL.createObjectURL(new Blob([source], { type: "image/svg+xml" }));
    link.download = "DineQR-menu.svg";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }
  return (
    <aside className="paper qr-card" aria-label="Menu QR code">
      <button className="qr-toggle" aria-expanded={expanded} aria-controls="menu-code"
        onClick={() => setExpanded(!expanded)}>
        <Icon name="qr" /> Menu QR code <ChevronDown aria-hidden="true" size={18} />
      </button>
      <div id="menu-code" className={expanded ? "qr-content expanded" : "qr-content"}>
        <h2>Menu QR code</h2>
        <div className="code" ref={ref}>
          <QRCode value={url} title="Scan to view the menu" size={180} fgColor="#291911" />
        </div>
        <p>Guests can scan this code to browse your menu and order.</p>
        <button className="pill" onClick={download}><Icon name="download" size={18} /> Download QR</button>
      </div>
    </aside>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const path = "/menu/" + user.id;
  const [menu, setMenu] = useState(null);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [adding, setAdding] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    apiFetch("/api/menu", { signal: controller.signal }).then(setMenu).catch(err => {
      if (!controller.signal.aborted) setError(err.message);
    });
    return () => controller.abort();
  }, [attempt]);

  function updateItem(saved) {
    setMenu(items => items.map(item => item._id === saved._id ? saved : item));
  }

  function saveItem(saved) {
    if (editing) updateItem(saved);
    else setMenu(items => [saved, ...items]);
    setEditing(null);
    setAdding(false);
  }

  const categories = [...new Set(menu?.map(item => item.category).filter(Boolean))];

  return (
    <DashboardLayout title="Your menu" actions={
      <>
        <Link className="pill" to={path} target="_blank" rel="noreferrer">View menu <Icon name="external" size={17} /></Link>
        <button className="btn" disabled={!menu} onClick={() => setAdding(true)}><Icon name="plus" /> Add item</button>
      </>
    }>
      <div className="menu-manager">
        <MenuCode path={path} />
        {error ? (
          <Empty title="Couldn’t load your menu">
            <p>{error}</p>
            <button className="text-link" onClick={() => { setError(""); setAttempt(attempt + 1); }}>Try again</button>
          </Empty>
        ) : !menu ? (
          <section aria-label="Loading menu" aria-busy="true"><MenuItemSkeleton /></section>
        ) : menu.length === 0 ? (
          <Empty title="Add your first dish" picture={1}>
            <p>Enter a name, category and price to start taking orders.</p>
            <button className="btn" onClick={() => setAdding(true)}><Icon name="plus" /> Add first item</button>
          </Empty>
        ) : (
          <MenuList menu={menu} edit={setEditing} update={updateItem}
            remove={id => setMenu(items => items.filter(item => item._id !== id))} />
        )}
      </div>
      {adding && <AddMenuItemForm categories={categories} save={saveItem} close={() => setAdding(false)} />}
      {editing && <EditMenuItemForm categories={categories} item={editing} save={saveItem} close={() => setEditing(null)} />}
    </DashboardLayout>
  );
}
