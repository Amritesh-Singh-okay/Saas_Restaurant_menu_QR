import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import {
  ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Check, Clock3, Download, Eye, EyeOff,
  LockKeyhole, LogOut, Mail, Minus, Pencil, Plus, QrCode, ReceiptText, RefreshCw, Search,
  ShoppingBag, Store, Trash2, UserRound, X,
} from "lucide-react";

const icons = {
  mail: Mail, lock: LockKeyhole, eye: Eye, hidden: EyeOff, arrow: ArrowRight, back: ArrowLeft,
  external: ArrowUpRight, book: BookOpen, qr: QrCode, user: UserRound, shop: Store, plus: Plus,
  minus: Minus, close: X, bag: ShoppingBag, search: Search, check: Check, edit: Pencil, trash: Trash2,
  logout: LogOut, receipt: ReceiptText, refresh: RefreshCw, clock: Clock3, download: Download,
};

export function Icon({ name, size = 20 }) {
  const Glyph = icons[name];
  return <Glyph size={size} strokeWidth={1.9} aria-hidden="true" />;
}

export function Brand({ to }) {
  const logo = <><img src="/chef.svg" width="54" height="54" alt="" /><span>DineQR</span></>;
  return to ? <Link className="brand" to={to}>{logo}</Link> : <span className="brand">{logo}</span>;
}

export function Rays() {
  return (
    <svg className="rays" viewBox="0 0 36 36" fill="currentColor" aria-hidden="true">
      <path d="M4 20Q2 0 9 2q5 1-3 18ZM12 24Q24 2 29 8q4 5-15 18ZM17 31q20-10 18-2 0 4-18 4Z" />
    </svg>
  );
}

export function Notice({ children }) {
  return children ? <p className="notice" role="alert">{children}</p> : null;
}

export function Dialog({ title, close, children, busy }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog ref={ref} className="paper modal" aria-labelledby="dialog-heading"
      onCancel={event => { event.preventDefault(); if (!busy) close(); }}
      onClick={event => { if (!busy && event.target === ref.current) close(); }}>
      <div className="modal-content">
        <header className="split">
          <h2 id="dialog-heading">{title}</h2>
          <button className="icon-button" type="button" aria-label="Close" onClick={close} disabled={busy}>
            <Icon name="close" />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}

export function Empty({ title, children, picture = 15 }) {
  return (
    <section className="paper empty">
      <DishArt index={picture} />
      <h2>{title}</h2>
      {children}
    </section>
  );
}

// Row-major cells of the food illustration sheet. Unmatched items use the cloche.
const dishes = [
  /pizza|margherita/i, /pasta|spaghetti|penne|alfredo|macaroni/i, /burger/i, /sandwich|toastie/i,
  /curry|makhani|butter chicken|dal tadka|korma|paneer|gravy/i, /rice|biryani|pulao/i, /dosa/i, /momo|dumpling|dim sum/i,
  /fries|wedges/i, /ramen|noodle|chow mein/i, /salad/i, /samosa/i,
  /juice|lemonade|iced tea|soda|mocktail|mojito|drinks?|beverages?/i, /coffee|latte|cappuccino|espresso|chai/i, /cake|brownie/i,
];

export function DishArt({ item, index }) {
  const match = dishes.findIndex(pattern => pattern.test(item?.name));
  const category = dishes.findIndex(pattern => pattern.test(item?.category));
  const cell = index ?? (match >= 0 ? match : category >= 0 ? category : 15);
  const position = (cell % 4) * 100 / 3 + "% " + Math.floor(cell / 4) * 100 / 3 + "%";
  return <span className="dish-art" aria-hidden="true" style={{ backgroundPosition: position }} />;
}

