'use client';

import Link from 'next/link';
import {
  CalendarIcon,
  UsersIcon,
  CurrencyIcon,
  DocumentIcon,
  BoxIcon,
  ClipboardIcon,
  TrendUpIcon,
  AlertIcon,
  ChevronRightIcon,
  ClockIcon,
} from '@/components/icons';
import { getDashboardStats, appointments, billingGuides, inventoryItems, formatCurrency } from '@/data/mockData';

export default function Dashboard() {
  const stats = getDashboardStats();

  const statCards = [
    { title: 'Consultas Hoje', value: stats.todayAppointments, icon: CalendarIcon, color: 'primary', href: '/agendamento' },
    { title: 'Receita do Mês', value: formatCurrency(stats.monthRevenue), icon: CurrencyIcon, color: 'secondary', href: '/financeiro' },
    { title: 'Guias Pendentes', value: stats.pendingBillings, icon: DocumentIcon, color: 'accent', href: '/faturamento' },
    { title: 'Estoque Baixo', value: stats.lowStockItems, icon: BoxIcon, color: 'red', href: '/estoque' },
  ];

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      confirmed: 'bg-green-100 text-green-700',
      scheduled: 'bg-blue-100 text-blue-700',
      in_progress: 'bg-yellow-100 text-yellow-700',
      completed: 'bg-gray-100 text-gray-700',
      cancelled: 'bg-red-100 text-red-700',
    };
    const labels: Record<string, string> = {
      confirmed: 'Confirmado',
      scheduled: 'Agendado',
      in_progress: 'Em Atendimento',
      completed: 'Concluído',
      cancelled: 'Cancelado',
    };
    return { style: styles[status] || 'bg-gray-100 text-gray-700', label: labels[status] || status };
  };

  const getBillingStatusBadge = (status: string) => {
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

  const todayAppointments = appointments.filter(a => a.date === '2026-03-18');
  const lowStockItems = inventoryItems.filter(i => i.currentStock < i.minStock);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-dark-900">Dashboard</h1>
        <p className="text-dark-500 mt-1">Bem-vindo ao SaúdeGestão - Visão geral do sistema</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <Link
            key={index}
            href={stat.href}
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-dark-500 text-sm">{stat.title}</p>
                <p className="text-2xl font-bold text-dark-900 mt-1">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 bg-${stat.color}-50 rounded-xl flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Alerts */}
      {lowStockItems.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <AlertIcon className="w-6 h-6 text-red-600" />
            <div>
              <p className="font-medium text-red-800">Alerta de Estoque</p>
              <p className="text-sm text-red-600">
                {lowStockItems.length} item(ns) abaixo do estoque mínimo: {lowStockItems.map(i => i.name).join(', ')}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Appointments */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-dark-900">Agenda de Hoje</h2>
            <Link href="/agendamento" className="text-primary-600 text-sm font-medium hover:underline flex items-center gap-1">
              Ver tudo <ChevronRightIcon className="w-4 h-4" />
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {todayAppointments.slice(0, 5).map((apt) => {
              const badge = getStatusBadge(apt.status);
              return (
                <div key={apt.id} className="p-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 text-dark-500">
                        <ClockIcon className="w-4 h-4" />
                        <span className="text-sm font-medium">{apt.time}</span>
                      </div>
                      <div>
                        <p className="font-medium text-dark-900">{apt.patientName}</p>
                        <p className="text-sm text-dark-500">{apt.doctorName} - {apt.specialty}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${badge.style}`}>
                      {badge.label}
                    </span>
                  </div>
                </div>
              );
            })}
            {todayAppointments.length === 0 && (
              <div className="p-8 text-center text-dark-500">
                Nenhuma consulta agendada para hoje
              </div>
            )}
          </div>
        </div>

        {/* Billing Status */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-dark-900">Faturamento Recente</h2>
            <Link href="/faturamento" className="text-primary-600 text-sm font-medium hover:underline flex items-center gap-1">
              Ver tudo <ChevronRightIcon className="w-4 h-4" />
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {billingGuides.slice(0, 5).map((guide) => {
              const badge = getBillingStatusBadge(guide.status);
              return (
                <div key={guide.id} className="p-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-dark-900">{guide.guideNumber}</p>
                      <p className="text-sm text-dark-500">{guide.patientName} - {guide.healthInsurance}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-dark-900">{formatCurrency(guide.totalValue)}</p>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${badge.style}`}>
                        {badge.label}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-dark-900 mb-4">Ações Rápidas</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link href="/recepcao" className="flex flex-col items-center gap-2 p-4 bg-primary-50 rounded-xl hover:bg-primary-100 transition-colors">
            <UsersIcon className="w-8 h-8 text-primary-600" />
            <span className="text-sm font-medium text-primary-700">Novo Paciente</span>
          </Link>
          <Link href="/agendamento" className="flex flex-col items-center gap-2 p-4 bg-secondary-50 rounded-xl hover:bg-secondary-100 transition-colors">
            <CalendarIcon className="w-8 h-8 text-secondary-600" />
            <span className="text-sm font-medium text-secondary-700">Agendar Consulta</span>
          </Link>
          <Link href="/prontuario" className="flex flex-col items-center gap-2 p-4 bg-accent-50 rounded-xl hover:bg-accent-100 transition-colors">
            <ClipboardIcon className="w-8 h-8 text-accent-600" />
            <span className="text-sm font-medium text-accent-700">Prontuário</span>
          </Link>
          <Link href="/faturamento" className="flex flex-col items-center gap-2 p-4 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors">
            <DocumentIcon className="w-8 h-8 text-dark-600" />
            <span className="text-sm font-medium text-dark-700">Nova Guia</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
