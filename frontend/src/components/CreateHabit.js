import React, { useState } from 'react';
import { apiUrl } from '../api';

export default function CreateHabit({ userId, onCreated }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [frequency, setFrequency] = useState("daily");
  const [targetCount, setTargetCount] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const payload = { name, description, frequency, targetCount, userId };
    try {
      const res = await fetch(apiUrl('/api/habits'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setName(''); setDescription(''); setFrequency('daily'); setTargetCount(1);
      if (onCreated) onCreated(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="create-form" onSubmit={handleSubmit} aria-label="Create habit">
      <h3>Create Habit</h3>
      <div className="form-row">
        <label style={{ display: 'none' }} htmlFor="habit-name">Name</label>
        <input id="habit-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
      </div>

      <div className="form-row">
        <label style={{ display: 'none' }} htmlFor="habit-desc">Description</label>
        <input id="habit-desc" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description (optional)" />
      </div>

      <div className="form-row">
        <select value={frequency} onChange={(e) => setFrequency(e.target.value)} aria-label="Frequency">
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
      </div>

      <div className="form-row">
        <input type="number" min={1} value={targetCount} onChange={(e) => setTargetCount(Number(e.target.value))} aria-label="Target count" />
      </div>

      <div className="form-row">
        <button type="submit" disabled={loading}>{loading ? 'Creating...' : 'Create'}</button>
        {error && <span className="error">{error}</span>}
      </div>
    </form>
  );
}
