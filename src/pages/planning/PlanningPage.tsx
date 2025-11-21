import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { KPICard } from '../../components/ui/KPICard';
import { CalendarIcon, CheckCircleIcon, AlertCircleIcon, UsersIcon, PlusIcon } from 'lucide-react';
export function PlanningPage() {
  const navigate = useNavigate();
  const kpis = [{
    label: 'Eventos en Curso',
    value: '12',
    change: '+3 esta semana',
    trend: 'up' as const,
    icon: CalendarIcon,
    color: 'cyan' as const
  }, {
    label: 'Tareas Completadas',
    value: '89%',
    change: '+5% vs semana anterior',
    trend: 'up' as const,
    icon: CheckCircleIcon,
    color: 'emerald' as const
  }, {
    label: 'Alertas Pendientes',
    value: '7',
    change: '3 críticas',
    trend: 'neutral' as const,
    icon: AlertCircleIcon,
    color: 'amber' as const
  }, {
    label: 'Equipo Activo',
    value: '24',
    change: '8 equipos',
    trend: 'neutral' as const,
    icon: UsersIcon,
    color: 'purple' as const
  }];
  const upcomingEvents = [{
    id: 1,
    name: 'Conferencia Tech 2024',
    date: '2024-03-15',
    daysUntil: 45,
    progress: 75,
    tasks: {
      completed: 18,
      total: 24
    },
    team: 6,
    status: 'En Progreso'
  }, {
    id: 2,
    name: 'Boda García-López',
    date: '2024-03-20',
    daysUntil: 50,
    progress: 60,
    tasks: {
      completed: 12,
      total: 20
    },
    team: 4,
    status: 'Planificación'
  }, {
    id: 3,
    name: 'Lanzamiento Producto X',
    date: '2024-03-25',
    daysUntil: 55,
    progress: 45,
    tasks: {
      completed: 9,
      total: 20
    },
    team: 5,
    status: 'Planificación'
  }];
  const recentTasks = [{
    id: 1,
    title: 'Confirmar catering para Conferencia Tech',
    assignee: 'María González',
    dueDate: '2024-01-20',
    priority: 'high',
    status: 'pending'
  }, {
    id: 2,
    title: 'Revisar propuesta de decoración',
    assignee: 'Carlos Ruiz',
    dueDate: '2024-01-18',
    priority: 'medium',
    status: 'in-progress'
  }, {
    id: 3,
    title: 'Enviar cronograma a cliente',
    assignee: 'Ana Martínez',
    dueDate: '2024-01-17',
    priority: 'high',
    status: 'completed'
  }, {
    id: 4,
    title: 'Coordinar transporte de equipos',
    assignee: 'Luis Fernández',
    dueDate: '2024-01-22',
    priority: 'medium',
    status: 'pending'
  }];
  const getStatusColor = (status: string) => {
    const colors: Record<string, any> = {
      'En Progreso': 'info',
      Planificación: 'warning',
      Confirmado: 'success'
    };
    return colors[status] || 'neutral';
  };
  const getPriorityColor = (priority: string) => {
    const colors: Record<string, any> = {
      high: 'danger',
      medium: 'warning',
      low: 'neutral'
    };
    return colors[priority] || 'neutral';
  };
  const getTaskStatusColor = (status: string) => {
    const colors: Record<string, any> = {
      completed: 'success',
      'in-progress': 'info',
      pending: 'neutral'
    };
    return colors[status] || 'neutral';
  };
  return <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Planificación de Eventos
          </h1>
          <p className="text-gray-600 mt-1">
            Gestiona cronogramas, tareas y recursos del equipo
          </p>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate('/planning/timeline')}>
            Ver Cronograma
          </Button>
          <Button onClick={() => navigate('/planning/tasks/new')} className="flex items-center gap-2">
            <PlusIcon className="w-4 h-4" />
            Nueva Tarea
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map(kpi => <KPICard key={kpi.label} {...kpi} />)}
      </div>

      {/* Events & Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Events */}
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Próximos Eventos
          </h2>
          <div className="space-y-4">
            {upcomingEvents.map(event => <div key={event.id} onClick={() => navigate(`/planning/events/${event.id}`)} className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {event.name}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {event.date} • En {event.daysUntil} días
                    </p>
                  </div>
                  <Badge variant={getStatusColor(event.status)}>
                    {event.status}
                  </Badge>
                </div>

                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Progreso</span>
                      <span className="font-medium text-gray-900">
                        {event.progress}%
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-full transition-all duration-500" style={{
                    width: `${event.progress}%`
                  }} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">
                      {event.tasks.completed}/{event.tasks.total} tareas
                      completadas
                    </span>
                    <span className="text-gray-600">{event.team} miembros</span>
                  </div>
                </div>
              </div>)}
          </div>
        </Card>

        {/* Recent Tasks */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Tareas Recientes
            </h2>
            <Button variant="ghost" size="sm" onClick={() => navigate('/planning/tasks')}>
              Ver Todas
            </Button>
          </div>

          <div className="space-y-3">
            {recentTasks.map(task => <div key={task.id} className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium text-gray-900 flex-1">
                    {task.title}
                  </h3>
                  <Badge variant={getTaskStatusColor(task.status)} size="sm">
                    {task.status === 'completed' ? 'Completada' : task.status === 'in-progress' ? 'En Progreso' : 'Pendiente'}
                  </Badge>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{task.assignee}</span>
                  <div className="flex items-center gap-2">
                    <Badge variant={getPriorityColor(task.priority)} size="sm">
                      {task.priority === 'high' ? 'Alta' : task.priority === 'medium' ? 'Media' : 'Baja'}
                    </Badge>
                    <span className="text-gray-500">{task.dueDate}</span>
                  </div>
                </div>
              </div>)}
          </div>
        </Card>
      </div>
    </div>;
}