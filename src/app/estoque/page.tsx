'use client';

import { useState } from 'react';
import {
  BoxIcon,
  SearchIcon,
  PlusIcon,
  AlertIcon,
  EditIcon,
  TrendUpIcon,
  TrendDownIcon,
} from '@/components/icons';
import { inventoryItems, formatCurrency } from '@/data/mockData';

export default function Estoque() {
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<'item' | 'movement'>('item');

  const filteredItems = inventoryItems.filter(
    (item) =>
      (categoryFilter === 'all' || item.category === categoryFilter) &&
      (item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.code.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const lowStockItems = inventoryItems.filter((i) => i.currentStock < i.minStock);

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      medication: 'Medicamento',
      material: 'Material',
      equipment: 'Equipamento',
    };
    return labels[category] || category;
  };

  const getCategoryStyle = (category: string) => {
    const styles: Record<string, string> = {
      medication: 'bg-purple-100 text-purple-700',
      material: 'bg-blue-100 text-blue-700',
      equipment: 'bg-gray-100 text-gray-700',
    };
    return styles[category] || 'bg-gray-100 text-gray-700';
  };

  const getStockStatus = (current: number, min: number, max: number) => {
    if (current < min) return { label: 'Baixo', style: 'text-red-600', bg: 'bg-red-100' };
    if (current > max * 0.8) return { label: 'Alto', style: 'text-green-600', bg: 'bg-green-100' };
    return { label: 'Normal', style: 'text-blue-600', bg: 'bg-blue-100' };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark-900">Estoque</h1>
          <p className="text-dark-500 mt-1">Controle de medicamentos e materiais</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => {
              setModalType('movement');
              setShowModal(true);
            }}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-dark-700 rounded-lg hover:bg-gray-50"
          >
            <TrendUpIcon className="w-5 h-5" />
            Movimentação
          </button>
          <button
            onClick={() => {
              setModalType('item');
              setShowModal(true);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-primary text-white rounded-lg hover:opacity-90"
          >
            <PlusIcon className="w-5 h-5" />
            Novo Item
          </button>
        </div>
      </div>

      {/* Alerts */}
      {lowStockItems.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <AlertIcon className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-red-800">Itens com Estoque Baixo</p>
              <p className="text-sm text-red-600 mt-1">
                {lowStockItems.map((i) => `${i.name} (${i.currentStock}/${i.minStock})`).join(', ')}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-sm text-dark-500">Total de Itens</p>
          <p className="text-2xl font-bold text-dark-900">{inventoryItems.length}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-sm text-dark-500">Estoque Baixo</p>
          <p className="text-2xl font-bold text-red-600">{lowStockItems.length}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-sm text-dark-500">Medicamentos</p>
          <p className="text-2xl font-bold text-purple-600">
            {inventoryItems.filter((i) => i.category === 'medication').length}
          </p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-sm text-dark-500">Valor Total</p>
          <p className="text-2xl font-bold text-dark-900">
            {formatCurrency(
              inventoryItems.reduce((sum, i) => sum + i.currentStock * i.unitCost, 0)
            )}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex items-center gap-3 bg-gray-100 rounded-lg px-4 py-2 flex-1">
            <SearchIcon className="w-5 h-5 text-dark-400" />
            <input
              type="text"
              placeholder="Buscar por nome ou código..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent border-none outline-none text-sm flex-1"
            />
          </div>
          <div className="flex gap-2">
            {['all', 'medication', 'material', 'equipment'].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  categoryFilter === cat
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-dark-600 hover:bg-gray-100'
                }`}
              >
                {cat === 'all'
                  ? 'Todos'
                  : cat === 'medication'
                  ? 'Medicamentos'
                  : cat === 'material'
                  ? 'Materiais'
                  : 'Equipamentos'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Inventory List */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Item
                </th>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Categoria
                </th>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Estoque
                </th>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Custo Unit.
                </th>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Lote
                </th>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Validade
                </th>
                <th className="text-right text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredItems.map((item) => {
                const stockStatus = getStockStatus(item.currentStock, item.minStock, item.maxStock);
                return (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-dark-900">{item.name}</p>
                        <p className="text-sm text-dark-500">{item.code}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${getCategoryStyle(
                          item.category
                        )}`}
                      >
                        {getCategoryLabel(item.category)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`font-medium ${stockStatus.style}`}>
                          {item.currentStock}
                        </span>
                        <span className="text-dark-400">/ {item.maxStock} {item.unit}</span>
                      </div>
                      <div className="w-24 h-2 bg-gray-200 rounded-full mt-1">
                        <div
                          className={`h-full rounded-full ${stockStatus.bg}`}
                          style={{
                            width: `${Math.min((item.currentStock / item.maxStock) * 100, 100)}%`,
                          }}
                        />
                      </div>
                    </td>
                    <td className="px-6 py-4 text-dark-600">
                      {formatCurrency(item.unitCost)}
                    </td>
                    <td className="px-6 py-4 text-dark-600">{item.batch || '-'}</td>
                    <td className="px-6 py-4">
                      {item.expirationDate ? (
                        <span
                          className={
                            new Date(item.expirationDate) < new Date('2026-06-01')
                              ? 'text-red-600'
                              : 'text-dark-600'
                          }
                        >
                          {new Date(item.expirationDate).toLocaleDateString('pt-BR')}
                        </span>
                      ) : (
                        '-'
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-dark-500 hover:bg-gray-100 rounded-lg">
                        <EditIcon className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-dark-900/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-lg">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-dark-900">
                {modalType === 'item' ? 'Novo Item' : 'Movimentação de Estoque'}
              </h2>
            </div>
            <div className="p-6 space-y-4">
              {modalType === 'item' ? (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-dark-700 mb-1">Código</label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-dark-700 mb-1">
                        Categoria
                      </label>
                      <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                        <option value="medication">Medicamento</option>
                        <option value="material">Material</option>
                        <option value="equipment">Equipamento</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark-700 mb-1">Nome</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-dark-700 mb-1">
                        Estoque Mín.
                      </label>
                      <input
                        type="number"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-dark-700 mb-1">
                        Estoque Máx.
                      </label>
                      <input
                        type="number"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-dark-700 mb-1">
                        Custo Unit.
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-medium text-dark-700 mb-1">Tipo</label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2">
                        <input type="radio" name="movType" value="in" className="text-primary-600" />
                        <span className="text-dark-700">Entrada</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="radio" name="movType" value="out" className="text-primary-600" />
                        <span className="text-dark-700">Saída</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark-700 mb-1">Item</label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                      <option value="">Selecione</option>
                      {inventoryItems.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.code} - {item.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-dark-700 mb-1">
                        Quantidade
                      </label>
                      <input
                        type="number"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-dark-700 mb-1">Lote</label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark-700 mb-1">Motivo</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="Ex: Compra, Uso em atendimento..."
                    />
                  </div>
                </>
              )}
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-dark-600 hover:bg-gray-100 rounded-lg"
              >
                Cancelar
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gradient-primary text-white rounded-lg hover:opacity-90"
              >
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
