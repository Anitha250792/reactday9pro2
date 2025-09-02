/*
UserTable.jsx

Single-file React component that renders a table of users (name, age).
It demonstrates using React.Fragment with unique keys for each mapped user.

Save this file to: src/components/UserTable.jsx
Import it in your App (see instructions in the chat pane).
*/

import React from 'react';

const users = [
  { id: 101, name: 'Alice Johnson', age: 30 },
  { id: 102, name: 'Bob Smith', age: 24 },
  { id: 103, name: 'Carlos Diaz', age: 41 },
  { id: 104, name: 'Diana Lee', age: 29 },
];

export default function UserTable() {
  const tableStyle = { width: '100%', borderCollapse: 'collapse' };
  const thStyle = { textAlign: 'left', padding: '8px', borderBottom: '2px solid #ddd' };
  const tdStyle = { padding: '8px', borderBottom: '1px solid #eee' };

  return (
    <div style={{ maxWidth: 800, margin: '24px auto', fontFamily: 'system-ui, sans-serif' }}>
      <h2 style={{ marginBottom: 12 }}>User Table</h2>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Age</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            // React.Fragment used here so we can attach the `key` to the fragment
            // (useful if you want to return multiple sibling rows or other grouped elements per item)
            <React.Fragment key={user.id}>
              <tr>
                <td style={tdStyle}>{user.name}</td>
                <td style={tdStyle}>{user.age}</td>
              </tr>
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}
