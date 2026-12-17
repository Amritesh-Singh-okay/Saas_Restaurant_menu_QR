import { useState } from "react";
import { ChefHat, ChevronLeft, ChevronRight } from "lucide-react";
import { money } from "../../components/format";
import { Quantity } from "./GuestUI";
import demoMenu from "./demoMenu";

const specials = [
  { dish: demoMenu[1], poster: "pomodoro" },
  { dish: demoMenu[0], poster: "pizza" },
  { dish: demoMenu[2], poster: "burger" },
];

export default function FeaturedDishes() {
  const [slide, setSlide] = useState(0);
  const { dish, poster } = specials[slide];
  const [first, last] = dish.name.split(" ");
  const move = n => setSlide(i => (i + n + specials.length) % specials.length);

  return (
    <section className={"specials " + poster} aria-label="Chef’s specials" aria-roledescription="carousel">
      <img className="poster" src={"/" + poster + ".webp"} alt="" fetchPriority="high" />
      <div className="special-copy">
        <p className="kicker"><ChefHat aria-hidden="true" size={23} /> Chef’s special</p>
        <h2 aria-live="polite" aria-atomic="true">
          <span key={poster}>{first} <em>{last}</em></span>
          <span className="sr-only">{money(dish.price)}</span>
        </h2>
        <svg key={poster} className="swoop" viewBox="0 0 144 74" fill="none" aria-hidden="true">
          <path d="M4 12c13 30 60 51 72 23C86 8 44 1 48 33c4 34 58 43 91 9m-24 1 24-1-5 20" />
        </svg>
        <div className="special-actions">
          <Quantity item={dish} featured />
          <strong>{money(dish.price)}</strong>
        </div>
      </div>
      <div className="slide-controls">
        <button aria-label="Previous special" onClick={() => move(-1)}><ChevronLeft aria-hidden="true" /></button>
        <div aria-hidden="true">
          {specials.map(({ poster }, index) => <i key={poster} className={index === slide ? "current" : ""} />)}
        </div>
        <button aria-label="Next special" onClick={() => move(1)}><ChevronRight aria-hidden="true" /></button>
      </div>
    </section>
  );
}
