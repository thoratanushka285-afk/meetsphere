import { useState } from "react";
import { createEvent } from "../api/api";
import { useNavigate } from "react-router-dom";

function CreateEvent() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    location: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    await createEvent(form);
    navigate("/");
  };

  return (
    <div className="form-page">
      <h1>Create Event</h1>

      <div className="form">
        <input name="title" placeholder="Title" onChange={handleChange} />
        <input name="description" placeholder="Description" onChange={handleChange} />
        <input type="date" name="date" onChange={handleChange} />
        <input name="location" placeholder="Location" onChange={handleChange} />

        <button onClick={submit}>Create Event</button>
      </div>
    </div>
  );
}

export default CreateEvent;