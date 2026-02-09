import React, { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

function App() {
  const [prices, setPrices] = useState([]);
  const [events, setEvents] = useState([]);

  // Fetch prices from Flask backend
  useEffect(() => {
    fetch('http://localhost:5000/prices')
      .then((res) => res.json())
      .then((data) => setPrices(data));

    fetch('http://localhost:5000/events')
      .then((res) => res.json())
      .then((data) => setEvents(data));
  }, []);

  // Highlight events on the chart (simple: mark as tooltip)
  const markEvents = (date) => {
    return events.find((e) => e.date === date)?.event || '';
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Brent Oil Prices Dashboard</h1>
      <LineChart
        width={900}
        height={400}
        data={prices}
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="Date" interval={50} />
        <YAxis dataKey="Price" />
        <Tooltip
          formatter={(value, name, props) => [
            value,
            markEvents(props.payload.Date),
          ]}
        />
        <Line type="monotone" dataKey="Price" stroke="#8884d8" dot={false} />
      </LineChart>
      <p>Hover over points to see event names for spikes/drops.</p>
    </div>
  );
}

export default App;
