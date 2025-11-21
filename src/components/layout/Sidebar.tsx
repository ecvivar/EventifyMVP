import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboardIcon, UsersIcon, PackageIcon, CalendarIcon, DollarSignIcon, BarChartIcon, LogOutIcon } from 'lucide-react';
import { Logo } from '../brand/Logo';
import { useAuth } from '../../contexts/AuthContext';
interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}
export function Sidebar({
  isOpen,
  onClose
}: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    user,
    logout,
    hasAccess
  } = useAuth();
  const allMenuItems = [{
    icon: LayoutDashboardIcon,
    label: 'Dashboard',
    path: '/dashboard',
    module: 'dashboard'
  }, {
    icon: UsersIcon,
    label: 'CRM & Ventas',
    path: '/crm',
    module: 'crm'
  }, {
    icon: PackageIcon,
    label: 'Proveedores',
    path: '/vendors',
    module: 'vendors'
  }, {
    icon: CalendarIcon,
    label: 'Planificación',
    path: '/planning',
    module: 'planning'
  }, {
    icon: DollarSignIcon,
    label: 'Financiero',
    path: '/financial',
    module: 'financial'
  }, {
    icon: BarChartIcon,
    label: 'Reportes',
    path: '/reports',
    module: 'reports'
  }];
  // Filter menu items based on user role
  const menuItems = allMenuItems.filter(item => item.module === 'dashboard' || hasAccess(item.module));
  const handleNavigation = (path: string) => {
    navigate(path);
    onClose();
  };
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  return <>
      {/* Mobile overlay */}
      {isOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden transition-opacity" onClick={onClose} />}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 z-50 h-full w-72 bg-gradient-to-b from-gray-900 via-gray-900 to-gray-800 text-white transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:z-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-gray-800">
            <Logo size="md" />
          </div>

          {/* User Info */}
          {user && <div className="px-6 py-4 border-b border-gray-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-white font-semibold">
                  {user.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    {user.name}
                  </p>
                  <p className="text-xs text-gray-400 truncate">{user.email}</p>
                </div>
              </div>
            </div>}

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = location.pathname.startsWith(item.path);
            return <button key={item.path} onClick={() => handleNavigation(item.path)} className={`
                    w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200
                    ${isActive ? 'bg-gradient-to-r from-cyan-500 to-cyan-600 text-white shadow-lg shadow-cyan-500/30' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}
                  `}>
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="font-medium">{item.label}</span>
                </button>;
          })}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-gray-800">
            <button onClick={handleLogout} className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-gray-800 hover:text-white transition-all duration-200">
              <LogOutIcon className="w-5 h-5" />
              <span className="font-medium">Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </aside>
    </>;
}