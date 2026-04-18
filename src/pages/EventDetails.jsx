import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getEvents } from "../api/api";

function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState({});

  useEffect(() => {
    getEvents().then(res => {
      const found = res.data.find(e => e._id === id);
      setEvent(found);
    });
  }, []);

  return (
    <div className="details">
      <h1>{event?.title}</h1>
      <p>{event?.description}</p>
      <p>📍 {event?.location}</p>
      <p>📅 {event?.date}</p>

      <button className="join-btn">Join Event</button>
    </div>
  );
}

export default EventDetails;