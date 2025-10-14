import React, { useEffect, useState } from "react";
import api from "../api";

function UsersList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get("/users")  // 👈 ye tera backend route hai
      .then((res) => {
        setUsers(res.data);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
      });
  }, []);

  return (
    <div>
      <h2>User List</h2>
      {users.map((user) => (
        <p key={user._id}>{user.name}</p>
      ))}
    </div>
  );
}

export default UsersList;
