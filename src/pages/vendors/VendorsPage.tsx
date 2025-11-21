import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { KPICard } from '../../components/ui/KPICard';
import { PackageIcon, TrendingUpIcon, CheckCircleIcon, ClockIcon, PlusIcon, SearchIcon, StarIcon } from 'lucide-react';
export function VendorsPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const kpis = [{
    label: 'Proveedores Activos',
    value: '48',
    change: '+5 este mes',
    trend: 'up' as const,
    icon: PackageIcon,
    color: 'cyan' as const
  }, {
    label: 'Calificación Promedio',
    value: '4.7',
    change: '+0.2 vs mes anterior',
    trend: 'up' as const,
    icon: StarIcon,
    color: 'amber' as const
  }, {
    label: 'Órdenes Completadas',
    value: '156',
    change: '+23 este mes',
    trend: 'up' as const,
    icon: CheckCircleIcon,
    color: 'emerald' as const
  }, {
    label: 'Tiempo Respuesta',
    value: '2.4h',
    change: '-0.5h mejora',
    trend: 'up' as const,
    icon: ClockIcon,
    color: 'purple' as const
  }];
  const vendors = [{
    id: 1,
    name: 'Catering Gourmet Premium',
    category: 'Catering',
    rating: 4.9,
    orders: 45,
    onTimeRate: 98,
    lastOrder: '2024-01-10',
    status: 'Activo',
    contact: 'Juan Pérez',
    phone: '+52 555-1234'
  }, {
    id: 2,
    name: 'Sonido & Luces Pro',
    category: 'Audio/Video',
    rating: 4.8,
    orders: 52,
    onTimeRate: 96,
    lastOrder: '2024-01-12',
    status: 'Activo',
    contact: 'Ana Martínez',
    phone: '+52 555-5678'
  }, {
    id: 3,
    name: 'Decoraciones Elegantes',
    category: 'Decoración',
    rating: 4.7,
    orders: 38,
    onTimeRate: 94,
    lastOrder: '2024-01-08',
    status: 'Activo',
    contact: 'Carlos López',
    phone: '+52 555-9012'
  }, {
    id: 4,
    name: 'Fotografía Profesional Plus',
    category: 'Fotografía',
    rating: 4.6,
    orders: 28,
    onTimeRate: 92,
    lastOrder: '2023-12-20',
    status: 'Inactivo',
    contact: 'Laura Sánchez',
    phone: '+52 555-3456'
  }];
  const filteredVendors = vendors.filter(vendor => vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) || vendor.category.toLowerCase().includes(searchTerm.toLowerCase()));
  return <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Gestión de Proveedores
          </h1>
          <p className="text-gray-600 mt-1">
            Administra tu red de proveedores y órdenes de compra
          </p>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate('/vendors/quotes')}>
            Comparar Cotizaciones
          </Button>
          <Button onClick={() => navigate('/vendors/new')} className="flex items-center gap-2">
            <PlusIcon className="w-4 h-4" />
            Nuevo Proveedor
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map(kpi => <KPICard key={kpi.label} {...kpi} />)}
      </div>

      {/* Vendors List */}
      <Card>
        <div className="mb-4">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input placeholder="Buscar proveedores por nombre o categoría..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-10" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredVendors.map(vendor => <div key={vendor.id} onClick={() => navigate(`/vendors/${vendor.id}`)} className="p-5 border border-gray-200 rounded-xl hover:shadow-md cursor-pointer transition-all">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">
                    {vendor.name}
                  </h3>
                  <p className="text-sm text-gray-600">{vendor.category}</p>
                </div>
                <Badge variant={vendor.status === 'Activo' ? 'success' : 'neutral'}>
                  {vendor.status}
                </Badge>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-3">
                <div className="text-center p-2 bg-amber-50 rounded-lg">
                  <div className="flex items-center justify-center gap-1 text-amber-600 mb-1">
                    <StarIcon className="w-4 h-4 fill-current" />
                    <span className="font-semibold">{vendor.rating}</span>
                  </div>
                  <p className="text-xs text-gray-600">Rating</p>
                </div>

                <div className="text-center p-2 bg-cyan-50 rounded-lg">
                  <p className="font-semibold text-cyan-600 mb-1">
                    {vendor.orders}
                  </p>
                  <p className="text-xs text-gray-600">Órdenes</p>
                </div>

                <div className="text-center p-2 bg-emerald-50 rounded-lg">
                  <p className="font-semibold text-emerald-600 mb-1">
                    {vendor.onTimeRate}%
                  </p>
                  <p className="text-xs text-gray-600">A Tiempo</p>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-600 pt-3 border-t border-gray-200">
                <div>
                  <p className="font-medium">{vendor.contact}</p>
                  <p className="text-xs">{vendor.phone}</p>
                </div>
                <p className="text-xs">Última orden: {vendor.lastOrder}</p>
              </div>
            </div>)}
        </div>
      </Card>
    </div>;
}