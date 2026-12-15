import { Link } from "react-router-dom";
import { items } from "../data/items.js";

export default function Home() {
  return (
    <div>
      <h1>Welcome to My Book Collection</h1>
      <p className="big">
        A curated list of my favourite books on programming, productivity, and
        fiction. Currently featuring <strong>{items.length}</strong> books.
      </p>
      <Link className="btn" to="/items">
        Browse all books
      </Link>
    </div>
  );
}