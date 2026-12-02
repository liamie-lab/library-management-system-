
import React, { useState } from "react";

function SpaceBookingPage() {
  const [space, setSpace] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleBooking = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/spaces/bookings",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            space,
            date,
            startTime,
            endTime,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Booking failed");
      }

      setMessage("Space booked successfully!");

      setSpace("");
      setDate("");
      setStartTime("");
      setEndTime("");
    } catch (error) {
      setMessage(error.message || "Unable to complete booking");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleBooking} style={styles.form}>
        <h2>Book a Library Space</h2>
        <p>Reserve your preferred study space.</p>

        {message && <p>{message}</p>}

        <label>Select Space</label>
        <select
          value={space}
          onChange={(e) => setSpace(e.target.value)}
          required
          style={styles.input}
        >
          <option value="">Choose a space</option>
          <option value="Study Room">Study Room</option>
          <option value="Discussion Room">Discussion Room</option>
          <option value="Reading Hall">Reading Hall</option>
          <option value="Computer Lab">Computer Lab</option>
        </select>

        <label>Booking Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          min={new Date().toISOString().split("T")[0]}
          required
          style={styles.input}
        />

        <label>Start Time</label>
        <input
          type="time"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
          required
          style={styles.input}
        />

        <label>End Time</label>
        <input
          type="time"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
          min={startTime || undefined}
          required
          style={styles.input}
        />

        <button
          type="submit"
          disabled={loading}
          style={styles.button}
        >
          {loading ? "Booking..." : "Book Space"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "80vh",
    padding: "20px",
  },
  form: {
    width: "400px",
    maxWidth: "100%",
    padding: "30px",
    boxShadow: "0 0 10px #ccc",
    borderRadius: "10px",
  },
  input: {
    width: "100%",
    padding: "12px",
    margin: "10px 0 20px",
    boxSizing: "border-box",
  },
  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#1e293b",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default SpaceBookingPage;
