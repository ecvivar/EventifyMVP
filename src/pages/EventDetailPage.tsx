import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { ArrowLeftIcon, EditIcon, TrashIcon, CalendarIcon, MapPinIcon, UsersIcon, DollarSignIcon } from 'lucide-react';
export function EventDetailPage() {
  const {
    id
  } = useParams();
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  // Mock data - in production, fetch from API
  const event = {
    id: Number(id),
    name: 'Conferencia Tech 2024',
    date: '2024-03-15',
    location: 'Centro de Convenciones',
    status: 'En Progreso',
    budget: '$45,000',
    attendees: 250,
    description: 'Conferencia anual de tecnología con speakers internacionales y workshops especializados.',
    organizer: 'María González',
    contact: 'maria@eventify.com'
  };
  const timeline = [{
    date: '2024-01-10',
    action: 'Evento creado',
    user: 'Admin Usuario',
    details: 'Evento inicial registrado en el sistema'
  }, {
    date: '2024-01-15',
    action: 'Presupuesto aprobado',
    user: 'María González',
    details: 'Presupuesto de $45,000 aprobado'
  }, {
    date: '2024-02-01',
    action: 'Proveedores confirmados',
    user: 'Carlos Ruiz',
    details: '5 proveedores confirmados para el evento'
  }, {
    date: '2024-02-20',
    action: 'Estado actualizado',
    user: 'Admin Usuario',
    details: 'Estado cambiado a "En Progreso"'
  }];
  const handleDelete = () => {
    // Mock delete - in production, call API
    setShowDeleteModal(false);
    navigate('/events');
  };
  return <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => navigate('/events')}>
          <ArrowLeftIcon className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">{event.name}</h1>
          <p className="text-gray-600 mt-1">
            Detalles y seguimiento del evento
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate(`/events/${id}/edit`)}>
            <EditIcon className="w-4 h-4 mr-2" />
            Editar
          </Button>
          <Button variant="danger" onClick={() => setShowDeleteModal(true)}>
            <TrashIcon className="w-4 h-4 mr-2" />
            Eliminar
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">
                Información General
              </h2>
              <Badge variant="info">{event.status}</Badge>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CalendarIcon className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600">Fecha</p>
                  <p className="font-medium text-gray-900">{event.date}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPinIcon className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600">Ubicación</p>
                  <p className="font-medium text-gray-900">{event.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <UsersIcon className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600">Asistentes Esperados</p>
                  <p className="font-medium text-gray-900">
                    {event.attendees} personas
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <DollarSignIcon className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600">Presupuesto</p>
                  <p className="font-medium text-gray-900">{event.budget}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-2">Descripción</p>
                <p className="text-gray-900">{event.description}</p>
              </div>
            </div>
          </Card>

          {/* Timeline */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Historial de Cambios
            </h2>

            <div className="space-y-4">
              {timeline.map((item, index) => <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 bg-blue-600 rounded-full" />
                    {index < timeline.length - 1 && <div className="w-0.5 h-full bg-gray-200 mt-2" />}
                  </div>

                  <div className="flex-1 pb-4">
                    <div className="flex items-start justify-between mb-1">
                      <p className="font-medium text-gray-900">{item.action}</p>
                      <span className="text-sm text-gray-500">{item.date}</span>
                    </div>
                    <p className="text-sm text-gray-600">{item.details}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Por {item.user}
                    </p>
                  </div>
                </div>)}
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <h3 className="font-semibold text-gray-900 mb-4">Organizador</h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-600">Nombre</p>
              <p className="font-medium text-gray-900">{event.organizer}</p>
              <p className="text-sm text-gray-600 mt-3">Contacto</p>
              <p className="font-medium text-gray-900">{event.contact}</p>
            </div>
          </Card>

          <Card>
            <h3 className="font-semibold text-gray-900 mb-4">
              Acciones Rápidas
            </h3>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                Ver Presupuesto
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Gestionar Proveedores
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Generar Reporte
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Delete Modal */}
      <Modal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)} title="Eliminar Evento">
        <div className="space-y-4">
          <p className="text-gray-600">
            ¿Estás seguro de que deseas eliminar el evento "{event.name}"? Esta
            acción no se puede deshacer.
          </p>
          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={() => setShowDeleteModal(false)}>
              Cancelar
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Eliminar
            </Button>
          </div>
        </div>
      </Modal>
    </div>;
}