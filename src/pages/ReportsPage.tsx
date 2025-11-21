import React from 'react';
import { Card } from '../components/ui/Card';
import { Select } from '../components/ui/Select';
import { Button } from '../components/ui/Button';
import { DownloadIcon, TrendingUpIcon, TrendingDownIcon } from 'lucide-react';
export function ReportsPage() {
  const eventPerformance = [{
    name: 'Conferencia Tech 2024',
    budget: 45000,
    actual: 43500,
    variance: -3.3,
    status: 'success'
  }, {
    name: 'Boda García-López',
    budget: 28500,
    actual: 29200,
    variance: 2.5,
    status: 'warning'
  }, {
    name: 'Lanzamiento Producto X',
    budget: 32000,
    actual: 31000,
    variance: -3.1,
    status: 'success'
  }, {
    name: 'Gala Anual Empresa',
    budget: 55000,
    actual: 57500,
    variance: 4.5,
    status: 'warning'
  }];
  const vendorPerformance = [{
    name: 'Catering Gourmet',
    events: 12,
    rating: 4.8,
    onTime: 95
  }, {
    name: 'Sonido Pro',
    events: 15,
    rating: 4.9,
    onTime: 98
  }, {
    name: 'Decoraciones Elegantes',
    events: 10,
    rating: 4.7,
    onTime: 92
  }, {
    name: 'Fotografía Profesional',
    events: 8,
    rating: 4.6,
    onTime: 90
  }];
  return <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reportes</h1>
          <p className="text-gray-600 mt-1">
            Análisis de desempeño y métricas clave
          </p>
        </div>

        <div className="flex gap-2">
          <Select options={[{
          value: 'month',
          label: 'Este Mes'
        }, {
          value: 'quarter',
          label: 'Este Trimestre'
        }, {
          value: 'year',
          label: 'Este Año'
        }]} value="month" />
          <Button variant="outline">
            <DownloadIcon className="w-4 h-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card padding="md">
          <p className="text-sm text-gray-600 mb-1">Eventos Completados</p>
          <p className="text-2xl font-bold text-gray-900">24</p>
          <p className="text-xs text-green-600 mt-1 flex items-center">
            <TrendingUpIcon className="w-3 h-3 mr-1" />
            +15% vs mes anterior
          </p>
        </Card>

        <Card padding="md">
          <p className="text-sm text-gray-600 mb-1">Satisfacción Promedio</p>
          <p className="text-2xl font-bold text-gray-900">4.7/5</p>
          <p className="text-xs text-green-600 mt-1 flex items-center">
            <TrendingUpIcon className="w-3 h-3 mr-1" />
            +0.3 vs mes anterior
          </p>
        </Card>

        <Card padding="md">
          <p className="text-sm text-gray-600 mb-1">Presupuesto Promedio</p>
          <p className="text-2xl font-bold text-gray-900">$38,500</p>
          <p className="text-xs text-red-600 mt-1 flex items-center">
            <TrendingDownIcon className="w-3 h-3 mr-1" />
            -5% vs mes anterior
          </p>
        </Card>

        <Card padding="md">
          <p className="text-sm text-gray-600 mb-1">Tasa de Éxito</p>
          <p className="text-2xl font-bold text-gray-900">94%</p>
          <p className="text-xs text-green-600 mt-1 flex items-center">
            <TrendingUpIcon className="w-3 h-3 mr-1" />
            +2% vs mes anterior
          </p>
        </Card>
      </div>

      {/* Event Performance */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Desempeño de Eventos
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Evento
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Presupuesto
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Real
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Variación
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {eventPerformance.map((event, index) => <tr key={index}>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {event.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    ${event.budget.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    ${event.actual.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`flex items-center ${event.status === 'success' ? 'text-green-600' : 'text-yellow-600'}`}>
                      {event.variance > 0 ? <TrendingUpIcon className="w-4 h-4 mr-1" /> : <TrendingDownIcon className="w-4 h-4 mr-1" />}
                      {Math.abs(event.variance)}%
                    </span>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Vendor Performance */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Desempeño de Proveedores
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Proveedor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Eventos
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Calificación
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Puntualidad
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {vendorPerformance.map((vendor, index) => <tr key={index}>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {vendor.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {vendor.events}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    ⭐ {vendor.rating}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center">
                      <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{
                      width: `${vendor.onTime}%`
                    }} />
                      </div>
                      <span className="text-gray-900 min-w-[40px]">
                        {vendor.onTime}%
                      </span>
                    </div>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </Card>
    </div>;
}