import  { useEffect, useState } from "react";
import  type { User } from "./types";

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState<string>("");

  useEffect(() => {
    async function fetchUsers() {
      try {
        setLoading(true);
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error("Failed to fetch users");

        const data: User[] = await res.json();
        setUsers(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  // BONUS: type-safe search filter
  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ maxWidth: 600, margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h1>Assignment 1 — Users</h1>

      {/* Search box */}
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by name…"
        style={{
          width: "100%",
          padding: "0.5rem",
          marginBottom: "1rem",
          border: "1px solid #ccc",
          borderRadius: 6,
        }}
      />

      {/* Loading & error */}
      {loading && <p>Loading users…</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {/* User list */}
      {!loading &&
        !error &&
        filteredUsers.map((user) => (
          <div
            key={user.id}
            style={{
              border: "1px solid #eee",
              marginBottom: "10px",
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            <h3>{user.name}</h3>
            <p>Email: {user.email}</p>
            <p>City: {user.address.city}</p>
          </div>
        ))}
    </div>
  );
}
