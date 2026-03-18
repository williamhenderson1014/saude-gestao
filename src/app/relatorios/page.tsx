'use client';

import { useState } from 'react';
import {
  ChartIcon,
  CalendarIcon,
  DownloadIcon,
  TrendUpIcon,
  TrendDownIcon,
  UsersIcon,
  CurrencyIcon,
  DocumentIcon,
} from '@/components/icons';
import { formatCurrency } from '@/data/mockData';

export default function Relatorios() {
  const [period, setPeriod] = useState('month');
  const [selectedReport, setSelectedReport] = useState<string | null>(null);

  const reports = [
    {
      id: 'appointments',
      title: 'Relatório de Atendimentos',
      description: 'Consultas, exames e procedimentos realizados',
      icon: CalendarIcon,
      color: 'primary',
    },
    {
      id: 'financial',
      title: 'Relatório Financeiro',
      description: 'Receitas, despesas e fluxo de caixa',
      icon: CurrencyIcon,
      color: 'green',
    },
    {
      id: 'billing',
      title: 'Relatório de Faturamento',
      description: 'Guias TISS e produção por convênio',
      icon: DocumentIcon,
      color: 'blue',
    },
    {
      id: 'patients',
      title: 'Relatório de Pacientes',
      description: 'Cadastros e perfil demográfico',
      icon: UsersIcon,
      color: 'purple',
    },
  ];

  const kpis = [
    { label: 'Atendimentos/Mês', value: '248', change: '+12%', positive: true },
    { label: 'Ticket Médio', value: formatCurrency(185), change: '+5%', positive: true },
    { label: 'Taxa de Retorno', value: '32%', change: '-3%', positive: false },
    { label: 'Ocupação Agenda', value: '78%', change: '+8%', positive: true },
  ];

  const topProcedures = [
    { name: 'Consulta em consultório', count: 145, value: 21750 },
    { name: 'Eletrocardiograma', count: 42, value: 3570 },
    { name: 'Ecocardiograma', count: 28, value: 8960 },
    { name: 'Hemograma completo', count: 89, value: 1780 },
    { name: 'Glicemia de jejum', count: 67, value: 670 },
  ];

  const revenueByInsurance = [
    { name: 'Unimed', value: 15000, percentage: 35 },
    { name: 'Bradesco Saúde', value: 10500, percentage: 25 },
    { name: 'SulAmérica', value: 8500, percentage: 20 },
    { name: 'Amil', value: 5500, percentage: 13 },
    { name: 'Particular', value: 3000, percentage: 7 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark-900">Relatórios</h1>
          <p className="text-dark-500 mt-1">Análises e indicadores do sistema</p>
        </div>
        <div className="flex gap-3">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="week">Esta Semana</option>
            <option value="month">Este Mês</option>
            <option value="quarter">Este Trimestre</option>
            <option value="year">Este Ano</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-dark-700 rounded-lg hover:bg-gray-50">
            <DownloadIcon className="w-5 h-5" />
            Exportar
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-sm text-dark-500">{kpi.label}</p>
            <div className="flex items-end justify-between mt-2">
              <p className="text-2xl font-bold text-dark-900">{kpi.value}</p>
              <div
                className={`flex items-center gap-1 text-sm font-medium ${
                  kpi.positive ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {kpi.positive ? (
                  <TrendUpIcon className="w-4 h-4" />
                ) : (
                  <TrendDownIcon className="w-4 h-4" />
                )}
                {kpi.change}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Report Types */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {reports.map((report) => (
          <button
            key={report.id}
            onClick={() => setSelectedReport(report.id)}
            className={`bg-white rounded-xl p-6 shadow-sm text-left hover:shadow-md transition-shadow ${
              selectedReport === report.id ? 'ring-2 ring-primary-500' : ''
            }`}
          >
            <div
              className={`w-12 h-12 bg-${report.color}-100 rounded-xl flex items-center justify-center mb-4`}
            >
              <report.icon className={`w-6 h-6 text-${report.color}-600`} />
            </div>
            <h3 className="font-semibold text-dark-900">{report.title}</h3>
            <p className="text-sm text-dark-500 mt-1">{report.description}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Procedures */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-semibold text-dark-900">Procedimentos Mais Realizados</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {topProcedures.map((proc, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-xs font-medium">
                      {index + 1}
                    </span>
                    <span className="text-dark-900">{proc.name}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-dark-900">{proc.count}x</p>
                    <p className="text-sm text-dark-500">{formatCurrency(proc.value)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Revenue by Insurance */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-semibold text-dark-900">Receita por Convênio</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {revenueByInsurance.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-dark-900">{item.name}</span>
                    <span className="font-medium text-dark-900">{formatCurrency(item.value)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-gray-200 rounded-full">
                      <div
                        className="h-full bg-primary-500 rounded-full"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-dark-500 w-10">{item.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Chart Placeholder */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-semibold text-dark-900">Evolução de Atendimentos</h3>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-primary-500 rounded-full" />
              <span className="text-sm text-dark-500">Consultas</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-secondary-500 rounded-full" />
              <span className="text-sm text-dark-500">Exames</span>
            </div>
          </div>
        </div>
        <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
          <div className="text-center">
            <ChartIcon className="w-12 h-12 text-dark-300 mx-auto mb-2" />
            <p className="text-dark-500">Gráfico de evolução mensal</p>
            <p className="text-sm text-dark-400">Integração com biblioteca de gráficos</p>
          </div>
        </div>
      </div>
    </div>
  );
}
