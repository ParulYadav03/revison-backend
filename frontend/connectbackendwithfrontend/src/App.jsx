import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Note: Changed port to 3000 to match your Express code
    axios.get("http://localhost:3000/api/twitter")
      .then(response => {
        setUsers(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []); // Empty array ensures it runs only once

  if (loading) return <p>Loading users...</p>;

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Twitter Users</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            <strong>ID:</strong> {user.id} | <strong>Name:</strong> {user.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
