import { Link } from "react-router-dom";

export default function ItemCard({ item }) {
  return (
    <div className="card">
      <h3>{item.name}</h3>
      <p className="muted">{item.category} · {item.publishedYear}</p>
      <p>Author: {item.author}</p>
      <Link className="btn" to={`/items/${item.id}`}>
        View details
      </Link>
    </div>
  );
}