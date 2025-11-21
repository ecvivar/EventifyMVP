import React, { useState, createContext, useContext } from 'react';
export type UserRole = 'director' | 'administrator' | 'sales' | 'procurement' | 'planning' | 'finance';
interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}
interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: UserRole) => void;
  logout: () => void;
  hasAccess: (module: string) => boolean;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
const moduleAccess: Record<UserRole, string[]> = {
  director: ['crm', 'vendors', 'planning', 'financial', 'reports'],
  administrator: ['crm', 'vendors', 'planning', 'financial', 'reports'],
  sales: ['crm', 'planning-view', 'financial-view'],
  procurement: ['vendors', 'planning-view', 'financial-view'],
  planning: ['planning', 'crm-view', 'vendors-view'],
  finance: ['financial', 'reports', 'crm-view']
};
export function AuthProvider({
  children
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const login = (email: string, password: string, role: UserRole) => {
    // Mock authentication - in production, call API
    setUser({
      id: '1',
      name: getRoleName(role),
      email,
      role
    });
  };
  const logout = () => {
    setUser(null);
  };
  const hasAccess = (module: string): boolean => {
    if (!user) return false;
    const userModules = moduleAccess[user.role];
    return userModules.includes(module) || userModules.includes(`${module}-view`);
  };
  return <AuthContext.Provider value={{
    user,
    login,
    logout,
    hasAccess
  }}>
      {children}
    </AuthContext.Provider>;
}
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
function getRoleName(role: UserRole): string {
  const names: Record<UserRole, string> = {
    director: 'Director General',
    administrator: 'Administrador',
    sales: 'Gerente de Ventas',
    procurement: 'Gerente de Compras',
    planning: 'Coordinador de Eventos',
    finance: 'Gerente Financiero'
  };
  return names[role];
}