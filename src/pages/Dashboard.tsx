import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { KPICard } from '../components/ui/KPICard';
import { useAuth } from '../contexts/AuthContext';
import { CalendarIcon, UsersIcon, DollarSignIcon, TrendingUpIcon, ArrowRightIcon } from 'lucide-react';
export function Dashboard() {
  const navigate = useNavigate();
  const {
    user,
    hasAccess
  } = useAuth();
  const kpis = [{
    label: 'Eventos Activos',
    value: '12',
    change: '+3 este mes',
    trend: 'up' as const,
    icon: CalendarIcon,
    color: 'cyan' as const
  }, {
    label: 'Leads en Pipeline',
    value: '47',
    change: '+12 esta semana',
    trend: 'up' as const,
    icon: UsersIcon,
    color: 'emerald' as const
  }, {
    label: 'Ingresos del Mes',
    value: '$425K',
    change: '+18% vs mes anterior',
    trend: 'up' as const,
    icon: DollarSignIcon,
    color: 'amber' as const
  }, {
    label: 'Tasa de Éxito',
    value: '94%',
    change: '+2% mejora',
    trend: 'up' as const,
    icon: TrendingUpIcon,
    color: 'purple' as const
  }];
  const modules = [{
    id: 'crm',
    title: 'CRM & Ventas',
    description: 'Gestiona leads, propuestas y pipeline de ventas',
    icon: UsersIcon,
    color: 'from-cyan-500 to-cyan-600',
    path: '/crm',
    stats: '47 leads activos'
  }, {
    id: 'vendors',
    title: 'Proveedores',
    description: 'Administra proveedores y órdenes de compra',
    icon: UsersIcon,
    color: 'from-amber-500 to-amber-600',
    path: '/vendors',
    stats: '48 proveedores'
  }, {
    id: 'planning',
    title: 'Planificación',
    description: 'Cronogramas, tareas y gestión de equipo',
    icon: CalendarIcon,
    color: 'from-purple-500 to-purple-600',
    path: '/planning',
    stats: '12 eventos en curso'
  }, {
    id: 'financial',
    title: 'Financiero',
    description: 'Presupuestos, costos y facturación',
    icon: DollarSignIcon,
    color: 'from-emerald-500 to-emerald-600',
    path: '/financial',
    stats: '$425K este mes'
  }, {
    id: 'reports',
    title: 'Reportes',
    description: 'Análisis y métricas de desempeño',
    icon: TrendingUpIcon,
    color: 'from-indigo-500 to-indigo-600',
    path: '/reports',
    stats: 'Ver análisis'
  }];
  const accessibleModules = modules.filter(module => hasAccess(module.id));
  return <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-cyan-500 via-purple-500 to-amber-500 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Bienvenido, {user?.name}</h1>
        <p className="text-cyan-50 text-lg">
          Aquí está tu resumen ejecutivo del día
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map(kpi => <KPICard key={kpi.label} {...kpi} />)}
      </div>

      {/* Modules Grid */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Módulos Disponibles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {accessibleModules.map(module => {
          const Icon = module.icon;
          return <Card key={module.id} className="group hover:shadow-lg cursor-pointer transition-all duration-300" onClick={() => navigate(module.path)}>
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${module.color}`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <ArrowRightIcon className="w-5 h-5 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all" />
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {module.title}
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  {module.description}
                </p>
                <p className="text-sm font-medium text-gray-900">
                  {module.stats}
                </p>
              </Card>;
        })}
        </div>
      </div>

      {/* Quick Actions */}
      {hasAccess('crm') && <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Acciones Rápidas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Button variant="outline" onClick={() => navigate('/crm/leads/new')} className="justify-start">
              + Nuevo Lead
            </Button>
            <Button variant="outline" onClick={() => navigate('/vendors/new')} className="justify-start">
              + Registrar Proveedor
            </Button>
            <Button variant="outline" onClick={() => navigate('/financial/invoices/new')} className="justify-start">
              + Crear Factura
            </Button>
          </div>
        </Card>}
    </div>;
}