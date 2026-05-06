import React, { useEffect, useMemo, useState } from "react";
import { useAuth } from "../auth/AuthProvider.jsx";
import api from "../auth/api.js";

export default function DashboardPage() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";


  const [loadingUsers, setLoadingUsers] = useState(false);
  const [users, setUsers] = useState([]);
  const [usersError, setUsersError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function loadUsers() {
      if (!isAdmin) return;
      setLoadingUsers(true);
      setUsersError(null);
      try {
        const res = await api.get("/api/admin/users");
        if (!ignore) setUsers(res.users || []);
      } catch (e) {
        if (!ignore) setUsersError(e?.message || "Failed to load users");
      } finally {
        if (!ignore) setLoadingUsers(false);
      }
    }

    loadUsers();

    return () => {
      ignore = true;
    };
  }, [isAdmin]);

  const tableRows = useMemo(() => {
    return (users || []).map((u) => ({
      id: u._id || u.id,
      name: u.name,
      email: u.email,
      phone: u.phone,
      designation: u.designation,
      role: u.role,
      createdAt: u.createdAt,
    }));
  }, [users]);

  return (
    <div className="dashGrid">
      <section className="hero">
        <div className="heroTitle">
          Welcome{user?.name ? `, ${user.name}` : ""}
        </div>

        <div className="heroSub">
          Your session is protected. This page can only be viewed after
          authentication.
        </div>
      </section>

      {isAdmin ? (
        <section className="dashCard">
          <div className="dashCardTitle">All Users</div>

          {loadingUsers ? (
            <div className="kv">
              <div className="v">Loading...</div>
            </div>
          ) : usersError ? (
            <div className="kv">
              <div className="v" style={{ color: "#b00020" }}>
                {usersError}
              </div>
            </div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    <th
                      style={{
                        textAlign: "left",
                        borderBottom: "1px solid #ddd",
                        padding: 8,
                      }}
                    >
                      Name
                    </th>
                    <th
                      style={{
                        textAlign: "left",
                        borderBottom: "1px solid #ddd",
                        padding: 8,
                      }}
                    >
                      Phone
                    </th>
                    <th
                      style={{
                        textAlign: "left",
                        borderBottom: "1px solid #ddd",
                        padding: 8,
                      }}
                    >
                      Email
                    </th>
                    <th
                      style={{
                        textAlign: "left",
                        borderBottom: "1px solid #ddd",
                        padding: 8,
                      }}
                    >
                      Designation
                    </th>
                    <th
                      style={{
                        textAlign: "left",
                        borderBottom: "1px solid #ddd",
                        padding: 8,
                      }}
                    >
                      Role
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {tableRows.length === 0 ? (
                    <tr>
                      <td colSpan={5} style={{ padding: 8, color: "#666" }}>
                        No users found.
                      </td>
                    </tr>
                  ) : (
                    tableRows.map((u) => (
                      <tr key={u.id}>
                        <td
                          style={{
                            padding: 8,
                            borderBottom: "1px solid #f0f0f0",
                          }}
                        >
                          {u.name}
                        </td>
                        <td
                          style={{
                            padding: 8,
                            borderBottom: "1px solid #f0f0f0",
                          }}
                        >
                          {u.phone}
                        </td>
                        <td
                          style={{
                            padding: 8,
                            borderBottom: "1px solid #f0f0f0",
                          }}
                        >
                          {u.email}
                        </td>
                        <td
                          style={{
                            padding: 8,
                            borderBottom: "1px solid #f0f0f0",
                          }}
                        >
                          {u.designation || ""}
                        </td>
                        <td
                          style={{
                            padding: 8,
                            borderBottom: "1px solid #f0f0f0",
                          }}
                        >
                          {u.role}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ) : (
        <section className="dashCard">
          <div className="dashCardTitle">Session status</div>
          <div className="kv">
            <div className="k">Name</div>
            <div className="v">{user?.name || "-"}</div>
          </div>

          <div className="kv">
            <div className="k">Phone</div>
            <div className="v">{user?.phone || "-"}</div>
          </div>

          <div className="kv">
            <div className="k">Email</div>
            <div className="v">{user?.email || "-"}</div>
          </div>

          <div className="kv">
            <div className="k">Designation</div>
            <div className="v">{user?.designation || "-"}</div>
          </div>
        </section>
      )}
    </div>
  );
}
