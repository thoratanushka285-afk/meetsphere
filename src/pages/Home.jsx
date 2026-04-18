import { useEffect, useState } from "react";
import { getEvents } from "../api/api";
import EventCard from "../components/EventCard";
import Sidebar from "../components/Sidebar";

function Home() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    getEvents().then(res => setEvents(res.data));
  }, []);

  return (
    <div className="dashboard">
      
      <Sidebar />

      <div className="main">
        <div className="topbar">
          <h1>Discover Events</h1>
        </div>

        <div className="cards">
          {events.map(e => (
            <EventCard key={e._id} event={e} />
          ))}
        </div>
      </div>

      <div className="right">
        <h3>Upcoming</h3>
        {events.slice(0, 3).map(e => (
          <div key={e._id} className="mini-card">
            <p>{e.title}</p>
            <small>{e.date}</small>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Home;