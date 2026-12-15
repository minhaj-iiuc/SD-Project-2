import { useParams, Link } from "react-router-dom";
import { items } from "../data/items.js";

export default function ItemDetail() {
  const { id } = useParams();
  const item = items.find((entry) => entry.id === Number(id));

  if (!item) {
    return (
      <div>
        <h1>Book Not Found</h1>
        <p>No book exists with ID "{id}".</p>
        <Link className="btn" to="/items">
          Back to list
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1>{item.name}</h1>
      <table className="detail">
        <tbody>
          <tr>
            <td>Genre</td>
            <td>{item.category}</td>
          </tr>
          <tr>
            <td>Author</td>
            <td>{item.author}</td>
          </tr>
          <tr>
            <td>Published Year</td>
            <td>{item.publishedYear}</td>
          </tr>
        </tbody>
      </table>

      <Link className="btn" to="/items">
        Back to list
      </Link>
    </div>
  );
}