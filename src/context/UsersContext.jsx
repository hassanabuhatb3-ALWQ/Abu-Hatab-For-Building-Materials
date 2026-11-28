import { createContext, useState } from "react";

export const UsersContext = createContext();

function UsersProvider({ children }) {

  const [users, setUsers] = useState([]);

  function addUser(newUser) {
    setUsers((prev) => [...prev, newUser]);
  }

  return (
    <UsersContext.Provider value={{ users, addUser }}>
      {children}
    </UsersContext.Provider>
  );
}

export default UsersProvider;