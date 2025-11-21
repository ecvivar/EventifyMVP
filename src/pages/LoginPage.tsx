import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Logo } from '../components/brand/Logo';
import { useAuth, UserRole } from '../contexts/AuthContext';
export function LoginPage() {
  const navigate = useNavigate();
  const {
    login
  } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('director');
  const roles: {
    value: UserRole;
    label: string;
    description: string;
  }[] = [{
    value: 'director',
    label: 'Director General',
    description: 'Acceso completo a todos los módulos'
  }, {
    value: 'administrator',
    label: 'Administrador',
    description: 'Acceso completo a todos los módulos'
  }, {
    value: 'sales',
    label: 'Gerente de Ventas',
    description: 'CRM, Planificación (vista), Financiero (vista)'
  }, {
    value: 'procurement',
    label: 'Gerente de Compras',
    description: 'Proveedores, Planificación (vista), Financiero (vista)'
  }, {
    value: 'planning',
    label: 'Coordinador de Eventos',
    description: 'Planificación, CRM (vista), Proveedores (vista)'
  }, {
    value: 'finance',
    label: 'Gerente Financiero',
    description: 'Financiero, Reportes, CRM (vista)'
  }];
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      login(email, password, selectedRole);
      navigate('/dashboard');
    }
  };
  return <div className="min-h-screen w-full bg-gradient-to-br from-cyan-50 via-purple-50 to-amber-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Logo size="lg" />
          </div>
          <p className="text-gray-600 mt-2">Sistema de Gestión Empresarial</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input label="Correo Electrónico" type="email" placeholder="usuario@eventify.com" value={email} onChange={e => setEmail(e.target.value)} required />

          <Input label="Contraseña" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Selecciona tu Rol
            </label>
            <div className="space-y-2">
              {roles.map(role => <label key={role.value} className={`
                    flex items-start p-4 border-2 rounded-xl cursor-pointer transition-all
                    ${selectedRole === role.value ? 'border-cyan-500 bg-cyan-50' : 'border-gray-200 hover:border-gray-300 bg-white'}
                  `}>
                  <input type="radio" name="role" value={role.value} checked={selectedRole === role.value} onChange={e => setSelectedRole(e.target.value as UserRole)} className="mt-1 text-cyan-600 focus:ring-cyan-500" />
                  <div className="ml-3 flex-1">
                    <p className="font-medium text-gray-900">{role.label}</p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {role.description}
                    </p>
                  </div>
                </label>)}
            </div>
          </div>

          <Button type="submit" className="w-full" size="lg">
            Iniciar Sesión
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Demo: usa cualquier email y contraseña
          </p>
        </div>
      </Card>
    </div>;
}