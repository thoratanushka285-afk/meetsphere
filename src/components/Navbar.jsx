import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <h2 className="logo">Meetspere</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/create">Create</Link>
        <Link to="/dashboard">Dashboard</Link>
      </div>
    </div>
  );
}

export default Navbar;