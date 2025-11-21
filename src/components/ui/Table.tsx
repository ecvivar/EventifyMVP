import React from 'react';
interface Column {
  key: string;
  label: string;
  width?: string;
}
interface TableProps {
  columns: Column[];
  data: any[];
  onRowClick?: (row: any) => void;
}
export function Table({
  columns,
  data,
  onRowClick
}: TableProps) {
  return <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            {columns.map(column => <th key={column.key} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" style={{
            width: column.width
          }}>
                {column.label}
              </th>)}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.length === 0 ? <tr>
              <td colSpan={columns.length} className="px-6 py-12 text-center text-gray-500">
                No hay datos disponibles
              </td>
            </tr> : data.map((row, index) => <tr key={index} onClick={() => onRowClick?.(row)} className={onRowClick ? 'hover:bg-gray-50 cursor-pointer transition-colors' : ''}>
                {columns.map(column => <td key={column.key} className="px-6 py-4 text-sm text-gray-900">
                    {row[column.key]}
                  </td>)}
              </tr>)}
        </tbody>
      </table>
    </div>;
}