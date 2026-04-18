import { useNavigate } from "react-router-dom";

function EventCard({ event }) {
  const navigate = useNavigate();

  return (
    <div className="card" onClick={() => navigate(`/event/${event._id}`)}>
      <h3>{event.title}</h3>
      <p>{event.description}</p>

      <div className="card-info">
        <span>📍 {event.location}</span>
        <span>📅 {event.date}</span>
      </div>

      <button className="join-btn">Join</button>
    </div>
  );
}

export default EventCard;