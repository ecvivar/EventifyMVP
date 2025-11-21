import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { ArrowLeftIcon } from 'lucide-react';
export function EventFormPage() {
  const navigate = useNavigate();
  const {
    id
  } = useParams();
  const isEdit = Boolean(id);
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    location: '',
    attendees: '',
    budget: '',
    status: 'Planificación',
    description: '',
    organizer: '',
    contact: ''
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock save - in production, call API
    navigate('/events');
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  return <div className="space-y-6 max-w-4xl">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => navigate('/events')}>
          <ArrowLeftIcon className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEdit ? 'Editar Evento' : 'Nuevo Evento'}
          </h1>
          <p className="text-gray-600 mt-1">
            {isEdit ? 'Actualiza la información del evento' : 'Completa los datos para crear un nuevo evento'}
          </p>
        </div>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Nombre del Evento" name="name" value={formData.name} onChange={handleChange} placeholder="Ej: Conferencia Tech 2024" required />

            <Input label="Fecha" name="date" type="date" value={formData.date} onChange={handleChange} required />

            <Input label="Ubicación" name="location" value={formData.location} onChange={handleChange} placeholder="Ej: Centro de Convenciones" required />

            <Input label="Número de Asistentes" name="attendees" type="number" value={formData.attendees} onChange={handleChange} placeholder="Ej: 250" required />

            <Input label="Presupuesto" name="budget" value={formData.budget} onChange={handleChange} placeholder="Ej: $45,000" required />

            <Select label="Estado" name="status" value={formData.status} onChange={handleChange} options={[{
            value: 'Planificación',
            label: 'Planificación'
          }, {
            value: 'Confirmado',
            label: 'Confirmado'
          }, {
            value: 'En Progreso',
            label: 'En Progreso'
          }, {
            value: 'Completado',
            label: 'Completado'
          }, {
            value: 'Cancelado',
            label: 'Cancelado'
          }]} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Descripción
            </label>
            <textarea name="description" value={formData.description} onChange={handleChange} rows={4} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Describe el evento..." />
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Información del Organizador
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Nombre del Organizador" name="organizer" value={formData.organizer} onChange={handleChange} placeholder="Ej: María González" required />

              <Input label="Correo de Contacto" name="contact" type="email" value={formData.contact} onChange={handleChange} placeholder="Ej: maria@eventify.com" required />
            </div>
          </div>

          <div className="flex gap-3 justify-end pt-4 border-t border-gray-200">
            <Button type="button" variant="outline" onClick={() => navigate('/events')}>
              Cancelar
            </Button>
            <Button type="submit">
              {isEdit ? 'Guardar Cambios' : 'Crear Evento'}
            </Button>
          </div>
        </form>
      </Card>
    </div>;
}