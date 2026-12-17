import { Icon } from "./UI";

export default function Search({ query, onChange }) {
  return (
    <div className="field search">
      <Icon name="search" size={18} />
      <input type="search" aria-label="Search menu" placeholder="Search menu" value={query}
        onChange={event => onChange(event.target.value)} />
    </div>
  );
}
