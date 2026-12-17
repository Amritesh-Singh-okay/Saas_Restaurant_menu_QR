import { useMemo } from "react";
import Fuse from "fuse.js";

export default function useMenuSearch(menu, query) {
  const term = query.trim().toLowerCase();
  const searching = Boolean(term);
  // Build once when searching starts, then reuse the index across keystrokes.
  const index = useMemo(() => searching && menu ? new Fuse(menu, {
    keys: [
      { name: "name", weight: 0.7 },
      { name: "category", weight: 0.2 },
      { name: "description", weight: 0.1 },
    ],
    useTokenSearch: true,
    tokenMatch: "all",
    ignoreLocation: true,
    threshold: 0.3,
  }) : null, [menu, searching]);

  return useMemo(() => {
    if (!index) return menu ?? [];
    return index.search(term).map(result => result.item);
  }, [index, menu, term]);
}
