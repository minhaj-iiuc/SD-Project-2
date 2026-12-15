import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div>
      <header className="navbar">
        <span className="brand">My Bookshelf</span>
        <nav className="links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/items">Books</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>

      <main className="page">
        <Outlet />
      </main>
    </div>
  );
}