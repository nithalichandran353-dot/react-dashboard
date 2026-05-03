import { useState } from "react";
import { useUsers } from "./hooks/useUsers";
import { useDebounce } from "./hooks/useDebounce";

function App() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);

  const debouncedSearch = useDebounce(search, 500);

  const { data, isLoading, isError } = useUsers(debouncedSearch, page);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Users Dashboard</h1>

      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
        style={{ padding: "8px", marginBottom: "10px", width: "250px" }}
      />

      {isLoading && <p>Loading...</p>}
      {isError && <p>Error loading users</p>}

      {data &&
        data.users.map((user) => (
          <div
            key={user.id}
            onClick={() => setSelectedUser(user)}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              margin: "10px 0",
              cursor: "pointer",
            }}
          >
            <p>
              {user.firstName} {user.lastName}
            </p>
            <p>{user.email}</p>
          </div>
        ))}

      <button onClick={() => setPage((p) => Math.max(p - 1, 1))}>
        Previous
      </button>

      <span style={{ margin: "0 10px" }}>Page {page}</span>

      <button onClick={() => setPage((p) => p + 1)}>Next</button>

      {/* USER DETAILS */}
      {selectedUser && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            border: "2px solid black",
          }}
        >
          <h2>User Details</h2>
          <p>
            <strong>Name:</strong> {selectedUser.firstName}{" "}
            {selectedUser.lastName}
          </p>
          <p>
            <strong>Email:</strong> {selectedUser.email}
          </p>
          <p>
            <strong>Phone:</strong> {selectedUser.phone}
          </p>
          <p>
            <strong>Age:</strong> {selectedUser.age}
          </p>

          <button onClick={() => setSelectedUser(null)}>Close</button>
        </div>
      )}
    </div>
  );
}

export default App;