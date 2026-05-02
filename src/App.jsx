import { useState } from "react";
import { useUsers } from "./hooks/useUsers";
import { useDebounce } from "./hooks/useDebounce";

function App() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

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
        style={{ padding: "8px", width: "250px", marginBottom: "20px" }}
      />

      {isLoading && <p>🔄 Loading users...</p>}

      {isError && (
        <p style={{ color: "red" }}>
          ❌ Something went wrong. Please try again.
        </p>
      )}

      {data && (
        <>
          {data.users.length === 0 ? (
            <p>No users found</p>
          ) : (
            data.users.map((user) => (
              <div
                key={user.id}
                style={{
                  border: "1px solid #ccc",
                  padding: "10px",
                  marginBottom: "10px",
                  borderRadius: "5px",
                }}
              >
                <p>
                  <strong>
                    {user.firstName} {user.lastName}
                  </strong>
                </p>
                <p>{user.email}</p>
              </div>
            ))
          )}

          <div style={{ marginTop: "20px" }}>
            <button onClick={() => setPage((p) => Math.max(p - 1, 1))}>
              Previous
            </button>

            <span style={{ margin: "0 10px" }}>Page {page}</span>

            <button onClick={() => setPage((p) => p + 1)}>Next</button>
          </div>
        </>
      )}
    </div>
  );
}

export default App;