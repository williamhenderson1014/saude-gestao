'use client';

import { useState } from 'react';
import {
  CalendarIcon,
  ClockIcon,
  PlusIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  UsersIcon,
} from '@/components/icons';
import { appointments, doctors, patients } from '@/data/mockData';

export default function Agendamento() {
  const [selectedDate, setSelectedDate] = useState('2026-03-18');
  const [showModal, setShowModal] = useState(false);
  const [view, setView] = useState<'day' | 'week'>('day');

  const dayAppointments = appointments.filter((a) => a.date === selectedDate);

  const timeSlots = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
    '11:00', '11:30', '12:00', '14:00', '14:30', '15:00',
    '15:30', '16:00', '16:30', '17:00', '17:30', '18:00',
  ];

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      confirmed: 'bg-green-100 text-green-700 border-green-200',
      scheduled: 'bg-blue-100 text-blue-700 border-blue-200',
      in_progress: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      completed: 'bg-gray-100 text-gray-700 border-gray-200',
      cancelled: 'bg-red-100 text-red-700 border-red-200',
    };
    const labels: Record<string, string> = {
      confirmed: 'Confirmado',
      scheduled: 'Agendado',
      in_progress: 'Em Atendimento',
      completed: 'Concluído',
      cancelled: 'Cancelado',
    };
    return { style: styles[status] || styles.scheduled, label: labels[status] || status };
  };

  const getAppointmentForSlot = (time: string, doctorId: string) => {
    return dayAppointments.find((a) => a.time === time && a.doctorId === doctorId);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark-900">Agendamento</h1>
          <p className="text-dark-500 mt-1">Gerenciamento de consultas e procedimentos</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-primary text-white rounded-lg hover:opacity-90 transition-opacity"
        >
          <PlusIcon className="w-5 h-5" />
          Nova Consulta
        </button>
      </div>

      {/* Calendar Controls */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <ChevronLeftIcon className="w-5 h-5 text-dark-600" />
            </button>
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-primary-600" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="text-lg font-medium text-dark-900 border-none outline-none"
              />
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <ChevronRightIcon className="w-5 h-5 text-dark-600" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setView('day')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                view === 'day'
                  ? 'bg-primary-100 text-primary-700'
                  : 'text-dark-600 hover:bg-gray-100'
              }`}
            >
              Dia
            </button>
            <button
              onClick={() => setView('week')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                view === 'week'
                  ? 'bg-primary-100 text-primary-700'
                  : 'text-dark-600 hover:bg-gray-100'
              }`}
            >
              Semana
            </button>
          </div>
        </div>
      </div>

      {/* Schedule Grid */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-4 py-3 w-20">
                  Horário
                </th>
                {doctors.slice(0, 4).map((doctor) => (
                  <th
                    key={doctor.id}
                    className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-4 py-3"
                  >
                    <div>
                      <p className="text-dark-900 font-semibold normal-case">{doctor.name}</p>
                      <p className="text-dark-400 font-normal">{doctor.specialty}</p>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {timeSlots.map((time) => (
                <tr key={time} className="hover:bg-gray-50">
                  <td className="px-4 py-2 text-sm font-medium text-dark-600">
                    <div className="flex items-center gap-2">
                      <ClockIcon className="w-4 h-4" />
                      {time}
                    </div>
                  </td>
                  {doctors.slice(0, 4).map((doctor) => {
                    const apt = getAppointmentForSlot(time, doctor.id);
                    if (apt) {
                      const badge = getStatusBadge(apt.status);
                      return (
                        <td key={doctor.id} className="px-4 py-2">
                          <div
                            className={`p-2 rounded-lg border ${badge.style} cursor-pointer hover:shadow-sm transition-shadow`}
                          >
                            <p className="font-medium text-sm">{apt.patientName}</p>
                            <div className="flex items-center justify-between mt-1">
                              <span className="text-xs">{apt.type === 'consultation' ? 'Consulta' : apt.type === 'return' ? 'Retorno' : 'Exame'}</span>
                              <span className="text-xs font-medium">{badge.label}</span>
                            </div>
                          </div>
                        </td>
                      );
                    }
                    return (
                      <td key={doctor.id} className="px-4 py-2">
                        <button
                          onClick={() => setShowModal(true)}
                          className="w-full h-12 border-2 border-dashed border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors"
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Today's Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <CalendarIcon className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-dark-900">{dayAppointments.length}</p>
              <p className="text-sm text-dark-500">Total de Consultas</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <UsersIcon className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-dark-900">
                {dayAppointments.filter((a) => a.status === 'confirmed').length}
              </p>
              <p className="text-sm text-dark-500">Confirmadas</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <ClockIcon className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-dark-900">
                {dayAppointments.filter((a) => a.status === 'scheduled').length}
              </p>
              <p className="text-sm text-dark-500">Aguardando</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <ClockIcon className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-dark-900">
                {dayAppointments.filter((a) => a.status === 'in_progress').length}
              </p>
              <p className="text-sm text-dark-500">Em Atendimento</p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-dark-900/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-lg">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-dark-900">Nova Consulta</h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1">
                  Paciente
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                  <option value="">Selecione o paciente</option>
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1">
                  Médico
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                  <option value="">Selecione o médico</option>
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} - {d.specialty}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1">
                    Data
                  </label>
                  <input
                    type="date"
                    defaultValue={selectedDate}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1">
                    Horário
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                    {timeSlots.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1">
                  Tipo
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                  <option value="consultation">Consulta</option>
                  <option value="return">Retorno</option>
                  <option value="exam">Exame</option>
                  <option value="procedure">Procedimento</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1">
                  Observações
                </label>
                <textarea
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Observações adicionais..."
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
                Agendar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
