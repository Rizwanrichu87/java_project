import React, { useState } from "react";
import HabitList from "./components/HabitList";
import CreateHabit from "./components/CreateHabit";

function App() {
  const userId = 1; // sample user id
  const [refreshKey, setRefreshKey] = useState(0);

  function onCreated() {
    setRefreshKey((k) => k + 1);
  }

  return (
    <div className="container">
      <header className="app-header">
        <h1>Habit Tracker</h1>
        <div className="app-sub">Create and track small habits to build consistency.</div>
      </header>

      <div className="columns">
        <aside>
          <CreateHabit userId={userId} onCreated={onCreated} />
        </aside>
        <section style={{ flex: 1 }}>
          <HabitList userId={userId} refreshKey={refreshKey} />
        </section>
      </div>
    </div>
  );
}

export default App;
