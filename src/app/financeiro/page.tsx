'use client';

import { useState } from 'react';
import {
  CurrencyIcon,
  TrendUpIcon,
  TrendDownIcon,
  CalendarIcon,
  PlusIcon,
  FilterIcon,
} from '@/components/icons';
import { financialTransactions, formatCurrency, formatDate } from '@/data/mockData';

export default function Financeiro() {
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [showModal, setShowModal] = useState(false);

  const filteredTransactions = financialTransactions.filter(
    (t) => typeFilter === 'all' || t.type === typeFilter
  );

  const totals = {
    income: financialTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.value, 0),
    expense: financialTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.value, 0),
    pending: financialTransactions
      .filter((t) => t.status === 'pending')
      .reduce((sum, t) => (t.type === 'income' ? sum + t.value : sum - t.value), 0),
    overdue: financialTransactions
      .filter((t) => t.status === 'overdue')
      .reduce((sum, t) => sum + t.value, 0),
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      paid: 'bg-green-100 text-green-700',
      pending: 'bg-yellow-100 text-yellow-700',
      overdue: 'bg-red-100 text-red-700',
    };
    const labels: Record<string, string> = {
      paid: 'Pago',
      pending: 'Pendente',
      overdue: 'Atrasado',
    };
    return { style: styles[status] || 'bg-gray-100 text-gray-700', label: labels[status] || status };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark-900">Financeiro</h1>
          <p className="text-dark-500 mt-1">Controle de receitas e despesas</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-primary text-white rounded-lg hover:opacity-90"
        >
          <PlusIcon className="w-5 h-5" />
          Nova Transação
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-dark-500">Receitas</p>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(totals.income)}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <TrendUpIcon className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-dark-500">Despesas</p>
              <p className="text-2xl font-bold text-red-600">{formatCurrency(totals.expense)}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <TrendDownIcon className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-dark-500">Saldo</p>
              <p className={`text-2xl font-bold ${totals.income - totals.expense >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(totals.income - totals.expense)}
              </p>
            </div>
            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
              <CurrencyIcon className="w-6 h-6 text-primary-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-dark-500">A Receber</p>
              <p className="text-2xl font-bold text-yellow-600">{formatCurrency(totals.pending > 0 ? totals.pending : 0)}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
              <CalendarIcon className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex gap-2">
            <button
              onClick={() => setTypeFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                typeFilter === 'all'
                  ? 'bg-primary-100 text-primary-700'
                  : 'text-dark-600 hover:bg-gray-100'
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => setTypeFilter('income')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                typeFilter === 'income'
                  ? 'bg-green-100 text-green-700'
                  : 'text-dark-600 hover:bg-gray-100'
              }`}
            >
              Receitas
            </button>
            <button
              onClick={() => setTypeFilter('expense')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                typeFilter === 'expense'
                  ? 'bg-red-100 text-red-700'
                  : 'text-dark-600 hover:bg-gray-100'
              }`}
            >
              Despesas
            </button>
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm text-dark-600 hover:bg-gray-50">
              <FilterIcon className="w-4 h-4" />
              Filtros
            </button>
          </div>
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Descrição
                </th>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Categoria
                </th>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Vencimento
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
              {filteredTransactions.map((transaction) => {
                const badge = getStatusBadge(transaction.status);
                return (
                  <tr key={transaction.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            transaction.type === 'income'
                              ? 'bg-green-100'
                              : 'bg-red-100'
                          }`}
                        >
                          {transaction.type === 'income' ? (
                            <TrendUpIcon className="w-5 h-5 text-green-600" />
                          ) : (
                            <TrendDownIcon className="w-5 h-5 text-red-600" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-dark-900">{transaction.description}</p>
                          <p className="text-sm text-dark-500">
                            {transaction.type === 'income' ? 'Receita' : 'Despesa'}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
                        {transaction.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-dark-600">
                      {formatDate(transaction.dueDate)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`font-medium ${
                          transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                        }`}
                      >
                        {transaction.type === 'income' ? '+' : '-'}{' '}
                        {formatCurrency(transaction.value)}
                      </span>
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

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-dark-900/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-lg">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-dark-900">Nova Transação</h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1">Tipo</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="type" value="income" className="text-primary-600" />
                    <span className="text-dark-700">Receita</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="type" value="expense" className="text-primary-600" />
                    <span className="text-dark-700">Despesa</span>
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1">Descrição</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Descrição da transação"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1">Categoria</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                  <option value="">Selecione</option>
                  <option value="consultas">Consultas</option>
                  <option value="exames">Exames</option>
                  <option value="particular">Particular</option>
                  <option value="salarios">Salários</option>
                  <option value="aluguel">Aluguel</option>
                  <option value="materiais">Materiais</option>
                  <option value="energia">Energia</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1">Valor</label>
                  <input
                    type="number"
                    step="0.01"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="0,00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1">Vencimento</label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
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
