import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { KPICard } from '../../components/ui/KPICard';
import { StatusPipeline } from '../../components/ui/StatusPipeline';
import { UsersIcon, TrendingUpIcon, DollarSignIcon, CheckCircleIcon, PlusIcon, SearchIcon, PhoneIcon, MailIcon, CalendarIcon } from 'lucide-react';
export function CRMDashboard() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const kpis = [{
    label: 'Leads Activos',
    value: '47',
    change: '+12 este mes',
    trend: 'up' as const,
    icon: UsersIcon,
    color: 'cyan' as const
  }, {
    label: 'Tasa de Conversión',
    value: '68%',
    change: '+5% vs mes anterior',
    trend: 'up' as const,
    icon: TrendingUpIcon,
    color: 'emerald' as const
  }, {
    label: 'Pipeline Value',
    value: '$425K',
    change: '+18% este mes',
    trend: 'up' as const,
    icon: DollarSignIcon,
    color: 'amber' as const
  }, {
    label: 'Propuestas Ganadas',
    value: '23',
    change: '+8 este mes',
    trend: 'up' as const,
    icon: CheckCircleIcon,
    color: 'purple' as const
  }];
  const pipelineStages = [{
    id: 'lead',
    label: 'Nuevo Lead',
    count: 15,
    color: 'bg-gray-400'
  }, {
    id: 'contact',
    label: 'Contacto Inicial',
    count: 12,
    color: 'bg-cyan-500'
  }, {
    id: 'proposal',
    label: 'Propuesta Enviada',
    count: 10,
    color: 'bg-amber-500'
  }, {
    id: 'negotiation',
    label: 'Negociación',
    count: 7,
    color: 'bg-purple-500'
  }, {
    id: 'closed',
    label: 'Cerrado',
    count: 3,
    color: 'bg-emerald-500'
  }];
  const recentLeads = [{
    id: 1,
    name: 'María González',
    company: 'Tech Corp',
    email: 'maria@techcorp.com',
    phone: '+52 555-1234',
    stage: 'Propuesta Enviada',
    value: '$45,000',
    lastContact: '2024-01-15',
    priority: 'high'
  }, {
    id: 2,
    name: 'Carlos Ruiz',
    company: 'Innovate SA',
    email: 'carlos@innovate.com',
    phone: '+52 555-5678',
    stage: 'Negociación',
    value: '$32,000',
    lastContact: '2024-01-14',
    priority: 'high'
  }, {
    id: 3,
    name: 'Ana Martínez',
    company: 'Global Events',
    email: 'ana@globalevents.com',
    phone: '+52 555-9012',
    stage: 'Contacto Inicial',
    value: '$28,500',
    lastContact: '2024-01-13',
    priority: 'medium'
  }];
  const getStageColor = (stage: string) => {
    const colors: Record<string, string> = {
      'Nuevo Lead': 'neutral',
      'Contacto Inicial': 'info',
      'Propuesta Enviada': 'warning',
      Negociación: 'warning',
      Cerrado: 'success'
    };
    return colors[stage] || 'neutral';
  };
  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      high: 'danger',
      medium: 'warning',
      low: 'neutral'
    };
    return colors[priority] || 'neutral';
  };
  return <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">CRM & Ventas</h1>
          <p className="text-gray-600 mt-1">
            Gestiona tu pipeline de ventas y relaciones con clientes
          </p>
        </div>

        <Button onClick={() => navigate('/crm/leads/new')} className="flex items-center gap-2">
          <PlusIcon className="w-4 h-4" />
          Nuevo Lead
        </Button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map(kpi => <KPICard key={kpi.label} {...kpi} />)}
      </div>

      {/* Pipeline & Recent Leads */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pipeline */}
        <Card className="lg:col-span-1">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Pipeline de Ventas
          </h2>
          <StatusPipeline stages={pipelineStages} onStageClick={stageId => console.log('Stage clicked:', stageId)} />
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Total en Pipeline:</span>
              <span className="font-semibold text-gray-900">47 leads</span>
            </div>
          </div>
        </Card>

        {/* Recent Leads */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Leads Recientes
            </h2>
            <Button variant="ghost" size="sm" onClick={() => navigate('/crm/leads')}>
              Ver Todos
            </Button>
          </div>

          <div className="mb-4">
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input placeholder="Buscar leads..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-10" />
            </div>
          </div>

          <div className="space-y-3">
            {recentLeads.map(lead => <div key={lead.id} onClick={() => navigate(`/crm/leads/${lead.id}`)} className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer transition-all">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">{lead.name}</h3>
                    <p className="text-sm text-gray-600">{lead.company}</p>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant={getPriorityColor(lead.priority)}>
                      {lead.priority === 'high' ? 'Alta' : lead.priority === 'medium' ? 'Media' : 'Baja'}
                    </Badge>
                    <Badge variant={getStageColor(lead.stage) as any}>
                      {lead.stage}
                    </Badge>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-2">
                  <div className="flex items-center gap-1">
                    <MailIcon className="w-4 h-4" />
                    {lead.email}
                  </div>
                  <div className="flex items-center gap-1">
                    <PhoneIcon className="w-4 h-4" />
                    {lead.phone}
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-gray-600">
                    <CalendarIcon className="w-4 h-4" />
                    Último contacto: {lead.lastContact}
                  </div>
                  <span className="font-semibold text-gray-900">
                    {lead.value}
                  </span>
                </div>
              </div>)}
          </div>
        </Card>
      </div>
    </div>;
}