
import { createContext, useState, useEffect } from "react";

export const UsersContext = createContext();

const mainAdmin = {
  name: "hasan",
  email: "hasan@gmail.com",
  password: "123456",
  role: "admin",
};

function UsersProvider({ children }) {
  const [users, setUsers] = useState(() => {
    try {
      const savedUsers = localStorage.getItem("users");

      return savedUsers
        ? JSON.parse(savedUsers)
        : [mainAdmin];
    } catch {
      return [mainAdmin];
    }
  });

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  function addUser(newUser) {
    setUsers((prev) => {
      const exists = prev.some(
        (user) =>
          user.email.toLowerCase() ===
          newUser.email.toLowerCase()
      );

      return exists ? prev : [...prev, newUser];
    });
  }

  function updateUser(email, updatedUser) {
    if (email === mainAdmin.email) {
      return;
    }

    setUsers((prev) => {
      const exists = prev.some(
        (user) =>
          user.email !== email &&
          user.email.toLowerCase() ===
            updatedUser.email.toLowerCase()
      );

      if (exists) {
        return prev;
      }

      return prev.map((user) =>
        user.email === email ? updatedUser : user
      );
    });
  }

  function deleteUser(email) {
    if (email === mainAdmin.email) {
      return;
    }

    setUsers((prev) =>
      prev.filter((user) => user.email !== email)
    );
  }

  return (
    <UsersContext.Provider
      value={{
        users,
        addUser,
        updateUser,
        deleteUser,
      }}
    >
      {children}
    </UsersContext.Provider>
  );
}

export default UsersProvider;
