import React, { useEffect, useState } from "react";
import { apiUrl } from "../api";

function HabitList({ userId, refreshKey }) {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch(apiUrl(`/api/habits/user/${userId}`))
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setHabits(Array.isArray(data) ? data : []))
      .catch((e) => {
        console.error(e);
        setError(e.message || 'Failed to fetch');
      })
      .finally(() => setLoading(false));
  }, [userId, refreshKey]);

  return (
    <section className="habit-section">
      <h2>Your Habits</h2>
      {loading ? (
        <p className="empty">Loading...</p>
      ) : error ? (
        <div>
          <p className="empty">Error loading habits: {error}</p>
          <button onClick={() => setError(null) || setLoading(true) || window.location.reload()}>Retry</button>
        </div>
      ) : habits.length === 0 ? (
        <p className="empty">No habits found.</p>
      ) : (
        <ul className="habit-list">
          {habits.map((habit) => (
            <li key={habit.id} className="habit-card">
              <div>
                <div style={{ fontWeight: 700 }}>{habit.name}</div>
                <div className="habit-meta">{habit.description}</div>
              </div>
              <div className="habit-meta">{String(habit.frequency)}</div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default HabitList;
