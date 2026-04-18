import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Meetspere</h2>

      <Link to="/">🏠 Home</Link>
      <Link to="/create">➕ Create Event</Link>
      <Link to="/dashboard">📊 Dashboard</Link>
    </div>
  );
}

export default Sidebar;``