import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Table } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { PlusIcon, SearchIcon } from 'lucide-react';
export function EventsPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const events = [{
    id: 1,
    name: 'Conferencia Tech 2024',
    date: '2024-03-15',
    location: 'Centro de Convenciones',
    status: 'En Progreso',
    budget: '$45,000',
    attendees: 250
  }, {
    id: 2,
    name: 'Boda García-López',
    date: '2024-03-20',
    location: 'Hacienda El Paraíso',
    status: 'Planificación',
    budget: '$28,500',
    attendees: 150
  }, {
    id: 3,
    name: 'Lanzamiento Producto X',
    date: '2024-03-25',
    location: 'Hotel Grand Plaza',
    status: 'Confirmado',
    budget: '$32,000',
    attendees: 100
  }, {
    id: 4,
    name: 'Gala Anual Empresa',
    date: '2024-04-10',
    location: 'Salón Imperial',
    status: 'Planificación',
    budget: '$55,000',
    attendees: 300
  }, {
    id: 5,
    name: 'Seminario Marketing Digital',
    date: '2024-04-15',
    location: 'Auditorio Central',
    status: 'Confirmado',
    budget: '$18,000',
    attendees: 80
  }];
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'En Progreso':
        return 'info';
      case 'Planificación':
        return 'warning';
      case 'Confirmado':
        return 'success';
      case 'Completado':
        return 'neutral';
      case 'Cancelado':
        return 'danger';
      default:
        return 'neutral';
    }
  };
  const filteredEvents = events.filter(event => event.name.toLowerCase().includes(searchTerm.toLowerCase()) || event.location.toLowerCase().includes(searchTerm.toLowerCase()));
  const columns = [{
    key: 'name',
    label: 'Evento'
  }, {
    key: 'date',
    label: 'Fecha'
  }, {
    key: 'location',
    label: 'Ubicación'
  }, {
    key: 'attendees',
    label: 'Asistentes'
  }, {
    key: 'budget',
    label: 'Presupuesto'
  }, {
    key: 'status',
    label: 'Estado'
  }];
  const tableData = filteredEvents.map(event => ({
    ...event,
    status: <Badge variant={getStatusVariant(event.status)}>{event.status}</Badge>
  }));
  return <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Eventos</h1>
          <p className="text-gray-600 mt-1">Gestiona todos tus eventos</p>
        </div>

        <Button onClick={() => navigate('/events/new')} className="flex items-center gap-2">
          <PlusIcon className="w-4 h-4" />
          Nuevo Evento
        </Button>
      </div>

      <Card>
        <div className="mb-4">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input placeholder="Buscar eventos..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-10" />
          </div>
        </div>

        <Table columns={columns} data={tableData} onRowClick={row => navigate(`/events/${row.id}`)} />
      </Card>
    </div>;
}