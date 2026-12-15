import { useState } from "react";
import { items } from "../data/items.js";
import ItemCard from "../components/ItemCard.jsx";

export default function Items() {
  const [search, setSearch] = useState("");

  const visible = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Favourite Books</h1>

      <div className="toolbar">
        <input
          className="search"
          type="text"
          placeholder="Search by book title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <p className="muted">
        Showing {visible.length} of {items.length}
      </p>

      {visible.length === 0 ? (
        <p className="empty">Nothing found matching "{search}".</p>
      ) : (
        <div className="grid">
          {visible.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}