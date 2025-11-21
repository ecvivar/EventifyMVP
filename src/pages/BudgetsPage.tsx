import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { ArrowLeftIcon, PlusIcon, TrashIcon } from 'lucide-react';
interface BudgetItem {
  id: number;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}
export function BudgetsPage() {
  const navigate = useNavigate();
  const [eventName, setEventName] = useState('');
  const [items, setItems] = useState<BudgetItem[]>([{
    id: 1,
    description: '',
    quantity: 1,
    unitPrice: 0,
    total: 0
  }]);
  const addItem = () => {
    const newId = Math.max(...items.map(i => i.id), 0) + 1;
    setItems([...items, {
      id: newId,
      description: '',
      quantity: 1,
      unitPrice: 0,
      total: 0
    }]);
  };
  const removeItem = (id: number) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };
  const updateItem = (id: number, field: keyof BudgetItem, value: string | number) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const updated = {
          ...item,
          [field]: value
        };
        if (field === 'quantity' || field === 'unitPrice') {
          updated.total = updated.quantity * updated.unitPrice;
        }
        return updated;
      }
      return item;
    }));
  };
  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const tax = subtotal * 0.16; // 16% IVA
  const total = subtotal + tax;
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/budgets');
  };
  return <div className="space-y-6 max-w-6xl">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => navigate('/dashboard')}>
          <ArrowLeftIcon className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Nuevo Presupuesto
          </h1>
          <p className="text-gray-600 mt-1">
            Genera un presupuesto detallado para tu evento
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Nombre del Evento" value={eventName} onChange={e => setEventName(e.target.value)} placeholder="Selecciona o escribe el nombre del evento" required />

            <Input label="Fecha de Emisión" type="date" defaultValue={new Date().toISOString().split('T')[0]} required />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Partidas del Presupuesto
            </h2>
            <Button type="button" variant="outline" size="sm" onClick={addItem}>
              <PlusIcon className="w-4 h-4 mr-2" />
              Agregar Partida
            </Button>
          </div>

          <div className="space-y-4">
            {items.map((item, index) => <div key={item.id} className="grid grid-cols-12 gap-3 items-end">
                <div className="col-span-12 md:col-span-5">
                  <Input label={index === 0 ? 'Descripción' : ''} value={item.description} onChange={e => updateItem(item.id, 'description', e.target.value)} placeholder="Ej: Servicio de catering" required />
                </div>

                <div className="col-span-4 md:col-span-2">
                  <Input label={index === 0 ? 'Cantidad' : ''} type="number" min="1" value={item.quantity} onChange={e => updateItem(item.id, 'quantity', Number(e.target.value))} required />
                </div>

                <div className="col-span-4 md:col-span-2">
                  <Input label={index === 0 ? 'Precio Unit.' : ''} type="number" min="0" step="0.01" value={item.unitPrice} onChange={e => updateItem(item.id, 'unitPrice', Number(e.target.value))} required />
                </div>

                <div className="col-span-3 md:col-span-2">
                  <Input label={index === 0 ? 'Total' : ''} value={`$${item.total.toFixed(2)}`} disabled />
                </div>

                <div className="col-span-1 md:col-span-1">
                  {items.length > 1 && <Button type="button" variant="ghost" size="sm" onClick={() => removeItem(item.id)} className="text-red-600 hover:text-red-700 hover:bg-red-50">
                      <TrashIcon className="w-4 h-4" />
                    </Button>}
                </div>
              </div>)}
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="max-w-xs ml-auto space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal:</span>
                <span className="font-medium text-gray-900">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">IVA (16%):</span>
                <span className="font-medium text-gray-900">
                  ${tax.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-lg font-semibold pt-2 border-t border-gray-200">
                <span className="text-gray-900">Total:</span>
                <span className="text-blue-600">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </Card>

        <div className="flex gap-3 justify-end">
          <Button type="button" variant="outline" onClick={() => navigate('/dashboard')}>
            Cancelar
          </Button>
          <Button type="submit">Guardar Presupuesto</Button>
        </div>
      </form>
    </div>;
}