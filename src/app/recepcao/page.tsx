'use client';

import { useState } from 'react';
import {
  UsersIcon,
  SearchIcon,
  PlusIcon,
  EditIcon,
  PhoneIcon,
  EmailIcon,
  CalendarIcon,
  ChevronRightIcon,
} from '@/components/icons';
import { patients, formatDate, formatCPF } from '@/data/mockData';
import { Patient } from '@/types';

export default function Recepcao() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [showModal, setShowModal] = useState(false);

  const filteredPatients = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.cpf.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark-900">Recepção</h1>
          <p className="text-dark-500 mt-1">Cadastro e gerenciamento de pacientes</p>
        </div>
        <button
          onClick={() => {
            setSelectedPatient(null);
            setShowModal(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-primary text-white rounded-lg hover:opacity-90 transition-opacity"
        >
          <PlusIcon className="w-5 h-5" />
          Novo Paciente
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex items-center gap-3 bg-gray-100 rounded-lg px-4 py-3">
          <SearchIcon className="w-5 h-5 text-dark-400" />
          <input
            type="text"
            placeholder="Buscar por nome ou CPF..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent border-none outline-none text-sm flex-1"
          />
        </div>
      </div>

      {/* Patients List */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Paciente
                </th>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  CPF
                </th>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Contato
                </th>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Convênio
                </th>
                <th className="text-left text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Cadastro
                </th>
                <th className="text-right text-xs font-medium text-dark-500 uppercase tracking-wider px-6 py-4">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-primary-600 font-medium">
                          {patient.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-dark-900">{patient.name}</p>
                        <p className="text-sm text-dark-500">
                          {patient.gender === 'M' ? 'Masculino' : 'Feminino'} • {formatDate(patient.birthDate)}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-dark-600">{formatCPF(patient.cpf)}</td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-dark-600">
                        <PhoneIcon className="w-4 h-4" />
                        {patient.phone}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-dark-500">
                        <EmailIcon className="w-4 h-4" />
                        {patient.email}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {patient.healthInsurance ? (
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                        {patient.healthInsurance}
                      </span>
                    ) : (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                        Particular
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-dark-600 text-sm">
                    {formatDate(patient.createdAt)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => {
                          setSelectedPatient(patient);
                          setShowModal(true);
                        }}
                        className="p-2 text-dark-500 hover:bg-gray-100 rounded-lg"
                      >
                        <EditIcon className="w-5 h-5" />
                      </button>
                      <button className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg">
                        <ChevronRightIcon className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-dark-900/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-dark-900">
                {selectedPatient ? 'Editar Paciente' : 'Novo Paciente'}
              </h2>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    defaultValue={selectedPatient?.name}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1">
                    CPF
                  </label>
                  <input
                    type="text"
                    defaultValue={selectedPatient?.cpf}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1">
                    Data de Nascimento
                  </label>
                  <input
                    type="date"
                    defaultValue={selectedPatient?.birthDate}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1">
                    Sexo
                  </label>
                  <select
                    defaultValue={selectedPatient?.gender}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="">Selecione</option>
                    <option value="M">Masculino</option>
                    <option value="F">Feminino</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    defaultValue={selectedPatient?.phone}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1">
                    E-mail
                  </label>
                  <input
                    type="email"
                    defaultValue={selectedPatient?.email}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-dark-700 mb-1">
                    Endereço
                  </label>
                  <input
                    type="text"
                    defaultValue={selectedPatient?.address}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1">
                    Convênio
                  </label>
                  <select
                    defaultValue={selectedPatient?.healthInsurance}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="">Particular</option>
                    <option value="Unimed">Unimed</option>
                    <option value="Bradesco Saúde">Bradesco Saúde</option>
                    <option value="SulAmérica">SulAmérica</option>
                    <option value="Amil">Amil</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1">
                    Número da Carteirinha
                  </label>
                  <input
                    type="text"
                    defaultValue={selectedPatient?.healthInsuranceNumber}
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
