'use client';

import { useState } from 'react';
import {
  HeartIcon,
  SearchIcon,
  PlusIcon,
  DocumentIcon,
  CalendarIcon,
  UsersIcon,
} from '@/components/icons';
import { patients, formatDate } from '@/data/mockData';

export default function SUS() {
  const [activeTab, setActiveTab] = useState<'bpa' | 'apac' | 'aih'>('bpa');
  const [showModal, setShowModal] = useState(false);

  const susProcedures = [
    {
      id: 'sus1',
      code: '0301010064',
      description: 'Consulta Médica em Atenção Básica',
      patient: 'Maria Silva Santos',
      date: '2026-03-18',
      status: 'processed',
      value: 10.0,
    },
    {
      id: 'sus2',
      code: '0201010569',
      description: 'Coleta de material para exame laboratorial',
      patient: 'João Pedro Oliveira',
      date: '2026-03-17',
      status: 'pending',
      value: 2.73,
    },
    {
      id: 'sus3',
      code: '0301010072',
      description: 'Consulta/Atendimento de Urgência',
      patient: 'Ana Carolina Lima',
      date: '2026-03-16',
      status: 'processed',
      value: 10.0,
    },
  ];

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-700',
      processed: 'bg-green-100 text-green-700',
      rejected: 'bg-red-100 text-red-700',
    };
    const labels: Record<string, string> = {
      pending: 'Pendente',
      processed: 'Processado',
      rejected: 'Rejeitado',
    };
    return { style: styles[status] || 'bg-gray-100 text-gray-700', label: labels[status] || status };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark-900">Módulo SUS</h1>
          <p className="text-dark-500 mt-1">Gestão de procedimentos e faturamento SUS</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-primary text-white rounded-lg hover:opacity-90"
        >
          <PlusIcon className="w-5 h-5" />
          Novo Procedimento
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
              <DocumentIcon className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-dark-900">45</p>
              <p className="text-sm text-dark-500">Procedimentos/Mês</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <HeartIcon className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-dark-900">38</p>
              <p className="text-sm text-dark-500">Processados</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
              <CalendarIcon className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-dark-900">7</p>
              <p className="text-sm text-dark-500">Pendentes</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center">
              <UsersIcon className="w-6 h-6 text-secondary-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-dark-900">R$ 450,00</p>
              <p className="text-sm text-dark-500">Produção/Mês</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm">
        <div className="border-b border-gray-200">
          <div className="flex">
            <button
              onClick={() => setActiveTab('bpa')}
              className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'bpa'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-dark-500 hover:text-dark-700'
              }`}
            >
              BPA (Boletim de Produção Ambulatorial)
            </button>
            <button
              onClick={() => setActiveTab('apac')}
              className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'apac'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-dark-500 hover:text-dark-700'
              }`}
            >
              APAC (Alta Complexidade)
            </button>
            <button
              onClick={() => setActiveTab('aih')}
              className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'aih'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-dark-500 hover:text-dark-700'
              }`}
            >
              AIH (Internação)
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center gap-3 bg-gray-100 rounded-lg px-4 py-2 max-w-md">
            <SearchIcon className="w-5 h-5 text-dark-400" />
            <input
              type="text"
              placeholder="Buscar procedimento SIGTAP..."
              className="bg-transparent border-none outline-none text-sm flex-1"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Código SIGTAP
                </th>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Procedimento
                </th>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Paciente
                </th>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Data
                </th>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Valor
                </th>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {susProcedures.map((proc) => {
                const badge = getStatusBadge(proc.status);
                return (
                  <tr key={proc.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <span className="font-mono text-sm text-dark-900">{proc.code}</span>
                    </td>
                    <td className="px-6 py-4 text-dark-900">{proc.description}</td>
                    <td className="px-6 py-4 text-dark-600">{proc.patient}</td>
                    <td className="px-6 py-4 text-dark-600">{formatDate(proc.date)}</td>
                    <td className="px-6 py-4 font-medium text-dark-900">
                      R$ {proc.value.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${badge.style}`}>
                        {badge.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Export Section */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h3 className="font-semibold text-dark-900 mb-4">Exportar Produção</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1">Competência</label>
            <input
              type="month"
              defaultValue="2026-03"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 mb-1">Tipo</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
              <option value="bpa-c">BPA-C (Consolidado)</option>
              <option value="bpa-i">BPA-I (Individualizado)</option>
              <option value="apac">APAC</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="w-full px-4 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700">
              Gerar Arquivo
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-dark-900/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-lg">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-dark-900">Novo Procedimento SUS</h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1">
                  Código SIGTAP
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Ex: 0301010064"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1">Paciente</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                  <option value="">Selecione</option>
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} - {p.cpf}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1">
                    Data do Atendimento
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1">CID-10</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Ex: R51"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1">CNS Paciente</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Cartão Nacional de Saúde"
                />
              </div>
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
                Registrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
