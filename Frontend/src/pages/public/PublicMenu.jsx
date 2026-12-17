import { useState, useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowDownUp, CakeSlice, ChevronDown, CupSoda, Grid2X2, Hamburger, Heart, Pizza, Salad,
  Sandwich, Soup, Utensils, CookingPot, Coffee, Croissant,
} from "lucide-react";
import FeaturedDishes from "./FeaturedDishes";
import { useCart } from "../../context/useCart";
import { apiFetch } from "../../services/api";
import { MenuItemSkeleton } from "../../components/Skeleton";
import { DishArt, Empty, Icon, Rays } from "../../components/UI";
import Search from "../../components/Search";
import useMenuSearch from "../../components/useMenuSearch";
import { money } from "../../components/format";
import { GuestHeader, Quantity } from "./GuestUI";
import demoMenu from "./demoMenu";

function RecentOrder({ restaurantId }) {
  const [recent] = useState(() => JSON.parse(localStorage.getItem("lastOrder:" + restaurantId)));
  const [visible, setVisible] = useState(() => recent && recent.time + 600000 > Date.now());
  useEffect(() => {
    if (!recent) return;
    const remaining = recent.time + 600000 - Date.now();
    const timer = setTimeout(() => {
      setVisible(false);
      localStorage.removeItem("lastOrder:" + restaurantId);
    }, Math.max(0, remaining));
    return () => clearTimeout(timer);
  }, [recent, restaurantId]);
  if (!visible) return null;
  return <p className="recent"><Icon name="receipt" /> Last pickup number <strong>#{recent.orderNumber}</strong></p>;
}

const categories = [
  [/pizza/i, Pizza], [/pasta|noodle|soup/i, Soup], [/burger/i, Hamburger], [/drinks?|beverages?/i, CupSoda],
  [/sides?|salad|starter/i, Salad], [/dessert|cake|sweet/i, CakeSlice], [/sandwich/i, Sandwich],
  [/curr(y|ies)|main|gravy/i, CookingPot], [/rice|biryani/i, Soup], [/coffee|tea/i, Coffee],
  [/bread|pastry|bakery/i, Croissant],
];

function CategoryIcon({ category }) {
  const Symbol = category ? categories.find(([pattern]) => pattern.test(category))?.[1] || Utensils : Grid2X2;
  return <Symbol size={19} aria-hidden="true" strokeWidth={1.8} />;
}

function CategoryPicker({ filters, selection, select }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className={"category-picker" + (expanded ? " expanded" : "")}>
      <div className="categories" id="categories" aria-label="Categories" role="group">
        {[null, ...filters].map(value => (
          <button className="pill" key={value ?? ""} aria-pressed={value === selection}
            onClick={event => {
              select(value);
              event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
            }}>
            <CategoryIcon category={value} />{value || "All items"}
          </button>
        ))}
      </div>
      {filters.length > 2 && (
        <button className="pill expand-categories" aria-expanded={expanded} aria-controls="categories"
          aria-label={expanded ? "Show fewer categories" : "Show all categories"} onClick={() => setExpanded(!expanded)}>
          <ChevronDown aria-hidden="true" size={19} />
        </button>
      )}
    </div>
  );
}

const sorting = {
  default: "Sort by",
  low: "Price: low to high",
  high: "Price: high to low",
  name: "Name: A–Z",
};

function Sort({ sort, setSort }) {
  return (
    <div className="pill sort-control">
      <ArrowDownUp size={17} aria-hidden="true" />
      <span>{sorting[sort]}</span>
      <ChevronDown size={16} aria-hidden="true" />
      <select aria-label="Sort menu" value={sort} onChange={event => setSort(event.target.value)}>
        {Object.entries(sorting).map(([key, label]) => (
          <option key={key} value={key}>{key === "default" ? "Menu order" : label}</option>
        ))}
      </select>
    </div>
  );
}

function Dish({ item, saved, onSave }) {
  return (
    <article className={"paper dish" + (item.isAvailable ? "" : " unavailable")}>
      <div className="dish-picture">
        <DishArt item={item} />
        <button className="save-dish" onClick={onSave} aria-pressed={saved}
          aria-label={(saved ? "Remove " + item.name + " from" : "Save " + item.name + " to") + " favourites"}>
          <Heart size={20} aria-hidden="true" fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="dish-details">
        <h2>{item.name}</h2>
        <p>{item.description || item.category || "Other"}</p>
        <div className="split">
          <strong>{money(item.price)}</strong>
          {item.isAvailable ? <Quantity item={item} /> : <span className="sold">Sold out</span>}
        </div>
      </div>
    </article>
  );
}

export default function PublicMenu() {
  const { restaurantId, demo, count, cartPath, total } = useCart();
  const [menu, setMenu] = useState(demo ? demoMenu : null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [category, setCategory] = useState(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("default");
  const [params, setParams] = useSearchParams();
  const favourites = params.get("view") === "favourites";
  const savedKey = "favourites:" + restaurantId;
  const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem(savedKey) || "[]"));

  function toggleSaved(id) {
    const next = saved.includes(id) ? saved.filter(value => value !== id) : [...saved, id];
    setSaved(next);
    localStorage.setItem(savedKey, JSON.stringify(next));
  }

  function showMenu(onlySaved) {
    setQuery("");
    setCategory(null);
    setParams(onlySaved ? { view: "favourites" } : {});
    window.scrollTo(0, 0);
  }

  useEffect(() => {
    if (demo) return;
    const controller = new AbortController();
    apiFetch("/api/menu/" + encodeURIComponent(restaurantId), { signal: controller.signal })
      .then(setMenu)
      .catch(() => { if (!controller.signal.aborted) setError(true); });
    return () => controller.abort();
  }, [restaurantId, demo, attempt]);

  const available = useMemo(() => {
    if (!menu) return [];
    return favourites ? menu.filter(item => saved.includes(item._id)) : menu;
  }, [menu, favourites, saved]);
  const filters = [...new Set(available.map(item => item.category || "Other"))];
  const selection = filters.includes(category) ? category : null;
  const matches = useMenuSearch(available, query);
  const results = matches.filter(item => !selection || (item.category || "Other") === selection);
  if (sort === "low") results.sort((a, b) => a.price - b.price);
  if (sort === "high") results.sort((a, b) => b.price - a.price);
  if (sort === "name") results.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <>
      <GuestHeader favourites={favourites} onViewChange={showMenu} />
      <main className="container-wide menu-page">
        {!favourites && (demo ? <FeaturedDishes /> : (
          <section className="pickup-banner">
            <img className="poster" src="/pomodoro.webp" alt="" />
            <h2>Counter pickup</h2>
            <p>Choose your dishes and collect your order when your number is called.</p>
          </section>
        ))}
        <RecentOrder restaurantId={restaurantId} />
        <div className="menu-tools">
          <h1>{favourites ? "Favourites" : "Our menu"}<Rays /></h1>
          {favourites ? (
            <button className="back-to-menu text-link" onClick={() => showMenu(false)}><Icon name="back" size={16} />Menu</button>
          ) : demo && <span className="demo-note">Demo menu</span>}
          {available.length > 0 && (
            <>
              <Search query={query} onChange={setQuery} />
              <Sort sort={sort} setSort={setSort} />
            </>
          )}
        </div>
        {error ? (
          <Empty title="We couldn’t load the menu">
            <p>Check your connection or scan the restaurant’s QR code again.</p>
            <button className="btn" onClick={() => { setError(false); setAttempt(attempt + 1); }}>Try again</button>
          </Empty>
        ) : !menu ? (
          <section className="dish-grid" aria-label="Loading menu" aria-busy="true">
            {[1, 2, 3, 4].map(id => <MenuItemSkeleton key={id} />)}
          </section>
        ) : !menu.length ? (
          <Empty title="The menu is empty"><p>Check back soon or ask the restaurant about today’s dishes.</p></Empty>
        ) : !available.length ? (
          <Empty title="No favourites yet" picture={0}>
            <p>Tap the heart on a dish to save it here on this device.</p>
            <button className="btn" onClick={() => showMenu(false)}>Browse menu <Icon name="arrow" /></button>
          </Empty>
        ) : (
          <>
            <CategoryPicker filters={filters} selection={selection} select={setCategory} />
            <span className="sr-only" role="status">{results.length} dishes</span>
            {results.length ? (
              <section className="dish-grid" aria-label="Menu items">
                {results.map(item => (
                  <Dish key={item._id} item={item} saved={saved.includes(item._id)} onSave={() => toggleSaved(item._id)} />
                ))}
              </section>
            ) : (
              <Empty title="No matching dishes" picture={10}>
                <button className="text-link" onClick={() => { setQuery(""); setCategory(null); }}>Clear filters</button>
              </Empty>
            )}
          </>
        )}
        {count > 0 && (
          <div className="basket-bar">
            <Link to={cartPath} className="btn">
              <span aria-live="polite">{count} {count === 1 ? "item" : "items"} · {money(total)}</span>
              View cart <Icon name="arrow" />
            </Link>
          </div>
        )}
      </main>
    </>
  );
}
