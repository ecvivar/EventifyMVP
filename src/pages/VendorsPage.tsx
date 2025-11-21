import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Table } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { PlusIcon, SearchIcon } from 'lucide-react';
export function VendorsPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const vendors = [{
    id: 1,
    name: 'Catering Gourmet',
    category: 'Catering',
    contact: 'Juan Pérez',
    phone: '+52 555-1234',
    email: 'contacto@cateringgourmet.com',
    status: 'Activo',
    rating: 4.8
  }, {
    id: 2,
    name: 'Sonido Pro',
    category: 'Audio/Video',
    contact: 'Ana Martínez',
    phone: '+52 555-5678',
    email: 'info@sonidopro.com',
    status: 'Activo',
    rating: 4.9
  }, {
    id: 3,
    name: 'Decoraciones Elegantes',
    category: 'Decoración',
    contact: 'Carlos López',
    phone: '+52 555-9012',
    email: 'ventas@decorelegantes.com',
    status: 'Activo',
    rating: 4.7
  }, {
    id: 4,
    name: 'Fotografía Profesional',
    category: 'Fotografía',
    contact: 'Laura Sánchez',
    phone: '+52 555-3456',
    email: 'laura@fotopro.com',
    status: 'Inactivo',
    rating: 4.6
  }, {
    id: 5,
    name: 'Transporte VIP',
    category: 'Transporte',
    contact: 'Roberto García',
    phone: '+52 555-7890',
    email: 'reservas@transportevip.com',
    status: 'Activo',
    rating: 4.5
  }];
  const filteredVendors = vendors.filter(vendor => vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) || vendor.category.toLowerCase().includes(searchTerm.toLowerCase()) || vendor.contact.toLowerCase().includes(searchTerm.toLowerCase()));
  const columns = [{
    key: 'name',
    label: 'Proveedor'
  }, {
    key: 'category',
    label: 'Categoría'
  }, {
    key: 'contact',
    label: 'Contacto'
  }, {
    key: 'phone',
    label: 'Teléfono'
  }, {
    key: 'rating',
    label: 'Calificación'
  }, {
    key: 'status',
    label: 'Estado'
  }];
  const tableData = filteredVendors.map(vendor => ({
    ...vendor,
    rating: `⭐ ${vendor.rating}`,
    status: <Badge variant={vendor.status === 'Activo' ? 'success' : 'neutral'}>
        {vendor.status}
      </Badge>
  }));
  return <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Proveedores</h1>
          <p className="text-gray-600 mt-1">Gestiona tu red de proveedores</p>
        </div>

        <Button onClick={() => navigate('/vendors/new')} className="flex items-center gap-2">
          <PlusIcon className="w-4 h-4" />
          Nuevo Proveedor
        </Button>
      </div>

      <Card>
        <div className="mb-4">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input placeholder="Buscar proveedores..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-10" />
          </div>
        </div>

        <Table columns={columns} data={tableData} onRowClick={row => navigate(`/vendors/${row.id}`)} />
      </Card>
    </div>;
}