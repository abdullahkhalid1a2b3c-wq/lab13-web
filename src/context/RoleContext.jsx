import { createContext, useContext, useState, useCallback } from 'react';

const RoleContext = createContext(null);

export function RoleProvider({ children }) {
  const [role, setRole] = useState('admin');

  const toggleRole = useCallback(() => {
    setRole(prev => prev === 'admin' ? 'user' : 'admin');
  }, []);

  const isAdmin = role === 'admin';

  const value = {
    role,
    toggleRole,
    isAdmin,
  };

  return (
    <RoleContext.Provider value={value}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
}

export default RoleContext;