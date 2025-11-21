import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { ArrowLeftIcon } from 'lucide-react';
export function VendorFormPage() {
  const navigate = useNavigate();
  const {
    id
  } = useParams();
  const isEdit = Boolean(id);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Catering',
    contact: '',
    phone: '',
    email: '',
    address: '',
    status: 'Activo',
    notes: ''
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/vendors');
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  return <div className="space-y-6 max-w-4xl">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => navigate('/vendors')}>
          <ArrowLeftIcon className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEdit ? 'Editar Proveedor' : 'Nuevo Proveedor'}
          </h1>
          <p className="text-gray-600 mt-1">
            {isEdit ? 'Actualiza la información del proveedor' : 'Registra un nuevo proveedor en el sistema'}
          </p>
        </div>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Nombre del Proveedor" name="name" value={formData.name} onChange={handleChange} placeholder="Ej: Catering Gourmet" required />

            <Select label="Categoría" name="category" value={formData.category} onChange={handleChange} options={[{
            value: 'Catering',
            label: 'Catering'
          }, {
            value: 'Audio/Video',
            label: 'Audio/Video'
          }, {
            value: 'Decoración',
            label: 'Decoración'
          }, {
            value: 'Fotografía',
            label: 'Fotografía'
          }, {
            value: 'Transporte',
            label: 'Transporte'
          }, {
            value: 'Mobiliario',
            label: 'Mobiliario'
          }, {
            value: 'Seguridad',
            label: 'Seguridad'
          }, {
            value: 'Otro',
            label: 'Otro'
          }]} />

            <Input label="Persona de Contacto" name="contact" value={formData.contact} onChange={handleChange} placeholder="Ej: Juan Pérez" required />

            <Input label="Teléfono" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="Ej: +52 555-1234" required />

            <Input label="Correo Electrónico" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Ej: contacto@proveedor.com" required />

            <Select label="Estado" name="status" value={formData.status} onChange={handleChange} options={[{
            value: 'Activo',
            label: 'Activo'
          }, {
            value: 'Inactivo',
            label: 'Inactivo'
          }]} />
          </div>

          <Input label="Dirección" name="address" value={formData.address} onChange={handleChange} placeholder="Dirección completa del proveedor" />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notas Adicionales
            </label>
            <textarea name="notes" value={formData.notes} onChange={handleChange} rows={4} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Información adicional sobre el proveedor..." />
          </div>

          <div className="flex gap-3 justify-end pt-4 border-t border-gray-200">
            <Button type="button" variant="outline" onClick={() => navigate('/vendors')}>
              Cancelar
            </Button>
            <Button type="submit">
              {isEdit ? 'Guardar Cambios' : 'Registrar Proveedor'}
            </Button>
          </div>
        </form>
      </Card>
    </div>;
}