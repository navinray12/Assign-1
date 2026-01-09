import { useState } from "react";
import { subscribe } from "../services/api";

const EventCard = ({ event }) => {
  const [email, setEmail] = useState("");

  const handleClick = async () => {
    if (!email) {
      alert("Please enter email");
      return;
    }
    await subscribe(email, event.link);
    window.location.href = event.link;
  };

  return (
    <div className="bg-gray-200 rounded-xl shadow-md p-6 hover:shadow-lg transition">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">
        {event.title}
      </h3>

      <p className="text-sm text-gray-500 mb-4">
        {event.location}
      </p>

      <input
        type="email"
        placeholder="Enter your email"
        className="w-full border rounded-md px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) => setEmail(e.target.value)}
      />

      <button
        onClick={handleClick}
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
      >
        GET TICKETS
      </button>
    </div>
  );
};

export default EventCard;
