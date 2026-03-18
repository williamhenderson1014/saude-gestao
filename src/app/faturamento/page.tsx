'use client';

import { useState } from 'react';
import {
  DocumentIcon,
  SearchIcon,
  PlusIcon,
  DownloadIcon,
  SendIcon,
  EyeIcon,
} from '@/components/icons';
import { billingGuides, formatCurrency, formatDate } from '@/data/mockData';

export default function Faturamento() {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showModal, setShowModal] = useState(false);

  const filteredGuides = billingGuides.filter(
    (g) => statusFilter === 'all' || g.status === statusFilter
  );

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-700',
      sent: 'bg-blue-100 text-blue-700',
      approved: 'bg-green-100 text-green-700',
      denied: 'bg-red-100 text-red-700',
    };
    const labels: Record<string, string> = {
      pending: 'Pendente',
      sent: 'Enviada',
      approved: 'Aprovada',
      denied: 'Glosada',
    };
    return { style: styles[status] || 'bg-gray-100 text-gray-700', label: labels[status] || status };
  };

  const stats = {
    total: billingGuides.length,
    pending: billingGuides.filter((g) => g.status === 'pending').length,
    approved: billingGuides.filter((g) => g.status === 'approved').length,
    denied: billingGuides.filter((g) => g.status === 'denied').length,
    totalValue: billingGuides.reduce((sum, g) => sum + g.totalValue, 0),
    approvedValue: billingGuides
      .filter((g) => g.status === 'approved')
      .reduce((sum, g) => sum + g.totalValue, 0),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark-900">Faturamento TISS</h1>
          <p className="text-dark-500 mt-1">Gestão de guias e faturamento de convênios</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-dark-700 rounded-lg hover:bg-gray-50">
            <DownloadIcon className="w-5 h-5" />
            Exportar XML
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-primary text-white rounded-lg hover:opacity-90"
          >
            <PlusIcon className="w-5 h-5" />
            Nova Guia
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-sm text-dark-500">Total de Guias</p>
          <p className="text-2xl font-bold text-dark-900">{stats.total}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-sm text-dark-500">Pendentes</p>
          <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-sm text-dark-500">Valor Total</p>
          <p className="text-2xl font-bold text-dark-900">{formatCurrency(stats.totalValue)}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-sm text-dark-500">Valor Aprovado</p>
          <p className="text-2xl font-bold text-green-600">{formatCurrency(stats.approvedValue)}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex items-center gap-3 bg-gray-100 rounded-lg px-4 py-2 flex-1">
            <SearchIcon className="w-5 h-5 text-dark-400" />
            <input
              type="text"
              placeholder="Buscar por número da guia ou paciente..."
              className="bg-transparent border-none outline-none text-sm flex-1"
            />
          </div>
          <div className="flex gap-2">
            {['all', 'pending', 'sent', 'approved', 'denied'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  statusFilter === status
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-dark-600 hover:bg-gray-100'
                }`}
              >
                {status === 'all'
                  ? 'Todas'
                  : status === 'pending'
                  ? 'Pendentes'
                  : status === 'sent'
                  ? 'Enviadas'
                  : status === 'approved'
                  ? 'Aprovadas'
                  : 'Glosadas'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Guides List */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Guia
                </th>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Paciente
                </th>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Convênio
                </th>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Tipo
                </th>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Valor
                </th>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Status
                </th>
                <th className="text-right text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredGuides.map((guide) => {
                const badge = getStatusBadge(guide.status);
                return (
                  <tr key={guide.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-dark-900">{guide.guideNumber}</p>
                        <p className="text-sm text-dark-500">{formatDate(guide.createdAt)}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-dark-600">{guide.patientName}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">
                        {guide.healthInsurance}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-dark-600">
                      {guide.type === 'consultation' ? 'Consulta' : 'SP/SADT'}
                    </td>
                    <td className="px-6 py-4 font-medium text-dark-900">
                      {formatCurrency(guide.totalValue)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${badge.style}`}>
                        {badge.label}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2 text-dark-500 hover:bg-gray-100 rounded-lg">
                          <EyeIcon className="w-5 h-5" />
                        </button>
                        {guide.status === 'pending' && (
                          <button className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg">
                            <SendIcon className="w-5 h-5" />
                          </button>
                        )}
                      </div>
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
          <div className="bg-white rounded-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-dark-900">Nova Guia TISS</h2>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1">
                    Tipo de Guia
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                    <option value="consultation">Guia de Consulta</option>
                    <option value="sadt">Guia SP/SADT</option>
                    <option value="hospitalization">Guia de Internação</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1">
                    Convênio
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                    <option value="">Selecione</option>
                    <option value="unimed">Unimed</option>
                    <option value="bradesco">Bradesco Saúde</option>
                    <option value="sulamerica">SulAmérica</option>
                    <option value="amil">Amil</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1">
                    Paciente
                  </label>
                  <input
                    type="text"
                    placeholder="Buscar paciente..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1">
                    Número da Carteirinha
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <h3 className="font-medium text-dark-900 mb-3">Procedimentos (TUSS)</h3>
                <div className="space-y-3">
                  <div className="grid grid-cols-12 gap-2">
                    <div className="col-span-3">
                      <input
                        type="text"
                        placeholder="Código TUSS"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                    </div>
                    <div className="col-span-5">
                      <input
                        type="text"
                        placeholder="Descrição do procedimento"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                    </div>
                    <div className="col-span-2">
                      <input
                        type="number"
                        placeholder="Qtd"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                    </div>
                    <div className="col-span-2">
                      <input
                        type="number"
                        placeholder="Valor"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                    </div>
                  </div>
                  <button className="text-primary-600 text-sm font-medium hover:underline">
                    + Adicionar procedimento
                  </button>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-dark-700">Valor Total</span>
                  <span className="text-xl font-bold text-dark-900">R$ 0,00</span>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-dark-600 hover:bg-gray-100 rounded-lg"
              >
                Cancelar
              </button>
              <button className="px-4 py-2 border border-primary-300 text-primary-600 rounded-lg hover:bg-primary-50">
                Salvar Rascunho
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gradient-primary text-white rounded-lg hover:opacity-90"
              >
                Criar Guia
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
