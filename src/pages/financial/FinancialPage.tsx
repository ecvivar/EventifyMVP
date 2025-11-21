import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { KPICard } from '../../components/ui/KPICard';
import { DollarSignIcon, TrendingUpIcon, AlertTriangleIcon, FileTextIcon, PlusIcon } from 'lucide-react';
export function FinancialPage() {
  const navigate = useNavigate();
  const kpis = [{
    label: 'Ingresos del Mes',
    value: '$425K',
    change: '+18% vs mes anterior',
    trend: 'up' as const,
    icon: DollarSignIcon,
    color: 'emerald' as const
  }, {
    label: 'Margen Promedio',
    value: '32%',
    change: '+3% mejora',
    trend: 'up' as const,
    icon: TrendingUpIcon,
    color: 'cyan' as const
  }, {
    label: 'Desvíos Activos',
    value: '5',
    change: '2 críticos',
    trend: 'down' as const,
    icon: AlertTriangleIcon,
    color: 'amber' as const
  }, {
    label: 'Facturas Pendientes',
    value: '12',
    change: '$85K total',
    trend: 'neutral' as const,
    icon: FileTextIcon,
    color: 'purple' as const
  }];
  const budgetDeviations = [{
    id: 1,
    event: 'Conferencia Tech 2024',
    budgeted: 45000,
    actual: 47500,
    deviation: 5.6,
    category: 'Catering',
    status: 'warning'
  }, {
    id: 2,
    event: 'Boda García-López',
    budgeted: 28500,
    actual: 27200,
    deviation: -4.6,
    category: 'Decoración',
    status: 'success'
  }, {
    id: 3,
    event: 'Lanzamiento Producto X',
    budgeted: 32000,
    actual: 35800,
    deviation: 11.9,
    category: 'Audio/Video',
    status: 'critical'
  }];
  const recentInvoices = [{
    id: 1,
    number: 'INV-2024-001',
    client: 'Tech Corp',
    amount: 45000,
    date: '2024-01-15',
    status: 'paid',
    dueDate: '2024-01-30'
  }, {
    id: 2,
    number: 'INV-2024-002',
    client: 'Innovate SA',
    amount: 32000,
    date: '2024-01-14',
    status: 'pending',
    dueDate: '2024-01-29'
  }, {
    id: 3,
    number: 'INV-2024-003',
    client: 'Global Events',
    amount: 28500,
    date: '2024-01-13',
    status: 'pending',
    dueDate: '2024-01-28'
  }, {
    id: 4,
    number: 'INV-2024-004',
    client: 'Event Masters',
    amount: 55000,
    date: '2024-01-12',
    status: 'overdue',
    dueDate: '2024-01-27'
  }];
  const getDeviationColor = (deviation: number) => {
    if (deviation > 10) return 'danger';
    if (deviation > 5) return 'warning';
    if (deviation < -5) return 'success';
    return 'neutral';
  };
  const getInvoiceStatusColor = (status: string) => {
    const colors: Record<string, any> = {
      paid: 'success',
      pending: 'warning',
      overdue: 'danger'
    };
    return colors[status] || 'neutral';
  };
  return <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Gestión Financiera
          </h1>
          <p className="text-gray-600 mt-1">
            Control de presupuestos, costos y facturación
          </p>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate('/financial/budgets')}>
            Ver Presupuestos
          </Button>
          <Button onClick={() => navigate('/financial/invoices/new')} className="flex items-center gap-2">
            <PlusIcon className="w-4 h-4" />
            Nueva Factura
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map(kpi => <KPICard key={kpi.label} {...kpi} />)}
      </div>

      {/* Deviations & Invoices */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Budget Deviations */}
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Desvíos Presupuestarios
          </h2>
          <div className="space-y-3">
            {budgetDeviations.map(item => <div key={item.id} className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer transition-all">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {item.event}
                    </h3>
                    <p className="text-sm text-gray-600">{item.category}</p>
                  </div>
                  <Badge variant={getDeviationColor(item.deviation)}>
                    {item.deviation > 0 ? '+' : ''}
                    {item.deviation.toFixed(1)}%
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Presupuestado</p>
                    <p className="font-semibold text-gray-900">
                      ${item.budgeted.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600">Real</p>
                    <p className="font-semibold text-gray-900">
                      ${item.actual.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>)}
          </div>
        </Card>

        {/* Recent Invoices */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Facturas Recientes
            </h2>
            <Button variant="ghost" size="sm" onClick={() => navigate('/financial/invoices')}>
              Ver Todas
            </Button>
          </div>

          <div className="space-y-3">
            {recentInvoices.map(invoice => <div key={invoice.id} onClick={() => navigate(`/financial/invoices/${invoice.id}`)} className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer transition-all">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {invoice.number}
                    </h3>
                    <p className="text-sm text-gray-600">{invoice.client}</p>
                  </div>
                  <Badge variant={getInvoiceStatusColor(invoice.status)}>
                    {invoice.status === 'paid' ? 'Pagada' : invoice.status === 'pending' ? 'Pendiente' : 'Vencida'}
                  </Badge>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div>
                    <p className="text-gray-600">Monto</p>
                    <p className="font-semibold text-gray-900">
                      ${invoice.amount.toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-600">Vencimiento</p>
                    <p className="text-gray-900">{invoice.dueDate}</p>
                  </div>
                </div>
              </div>)}
          </div>
        </Card>
      </div>
    </div>;
}