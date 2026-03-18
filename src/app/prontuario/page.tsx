'use client';

import { useState } from 'react';
import {
  ClipboardIcon,
  SearchIcon,
  PlusIcon,
  CalendarIcon,
  DocumentIcon,
  PillIcon,
  ChevronRightIcon,
} from '@/components/icons';
import { patients, medicalRecords, formatDate } from '@/data/mockData';
import { Patient, MedicalRecord } from '@/types';

export default function Prontuario() {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewRecord, setShowNewRecord] = useState(false);

  const filteredPatients = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.cpf.includes(searchTerm)
  );

  const patientRecords = selectedPatient
    ? medicalRecords.filter((r) => r.patientId === selectedPatient.id)
    : [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-dark-900">Prontuário Eletrônico</h1>
        <p className="text-dark-500 mt-1">Histórico médico e evolução dos pacientes</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient List */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center gap-3 bg-gray-100 rounded-lg px-4 py-2">
              <SearchIcon className="w-5 h-5 text-dark-400" />
              <input
                type="text"
                placeholder="Buscar paciente..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-transparent border-none outline-none text-sm flex-1"
              />
            </div>
          </div>
          <div className="divide-y divide-gray-50 max-h-[600px] overflow-y-auto">
            {filteredPatients.map((patient) => (
              <button
                key={patient.id}
                onClick={() => setSelectedPatient(patient)}
                className={`w-full p-4 text-left hover:bg-gray-50 transition-colors ${
                  selectedPatient?.id === patient.id ? 'bg-primary-50' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-600 font-medium">
                      {patient.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-dark-900 truncate">{patient.name}</p>
                    <p className="text-sm text-dark-500">{patient.cpf}</p>
                  </div>
                  <ChevronRightIcon className="w-5 h-5 text-dark-400" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Medical Records */}
        <div className="lg:col-span-2 space-y-4">
          {selectedPatient ? (
            <>
              {/* Patient Header */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-2xl text-primary-600 font-medium">
                        {selectedPatient.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-dark-900">
                        {selectedPatient.name}
                      </h2>
                      <p className="text-dark-500">
                        {selectedPatient.gender === 'M' ? 'Masculino' : 'Feminino'} •{' '}
                        {formatDate(selectedPatient.birthDate)}
                      </p>
                      <div className="flex items-center gap-4 mt-2">
                        {selectedPatient.healthInsurance && (
                          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                            {selectedPatient.healthInsurance}
                          </span>
                        )}
                        <span className="text-sm text-dark-500">
                          CPF: {selectedPatient.cpf}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowNewRecord(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-primary text-white rounded-lg hover:opacity-90"
                  >
                    <PlusIcon className="w-5 h-5" />
                    Nova Evolução
                  </button>
                </div>
              </div>

              {/* Records List */}
              {patientRecords.length > 0 ? (
                patientRecords.map((record) => (
                  <div key={record.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
                    <div className="p-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <CalendarIcon className="w-5 h-5 text-primary-600" />
                        <span className="font-medium text-dark-900">
                          {formatDate(record.date)}
                        </span>
                        <span className="text-dark-500">•</span>
                        <span className="text-dark-600">{record.doctorName}</span>
                      </div>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                        {record.cid10}
                      </span>
                    </div>
                    <div className="p-6 space-y-4">
                      <div>
                        <h4 className="text-sm font-medium text-dark-500 mb-1">Anamnese</h4>
                        <p className="text-dark-900">{record.anamnesis}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-dark-500 mb-1">Evolução</h4>
                        <p className="text-dark-900">{record.evolution}</p>
                      </div>

                      {record.prescriptions.length > 0 && (
                        <div>
                          <h4 className="text-sm font-medium text-dark-500 mb-2 flex items-center gap-2">
                            <PillIcon className="w-4 h-4" />
                            Prescrições
                          </h4>
                          <div className="space-y-2">
                            {record.prescriptions.map((rx) => (
                              <div
                                key={rx.id}
                                className="p-3 bg-gray-50 rounded-lg"
                              >
                                <p className="font-medium text-dark-900">{rx.medication}</p>
                                <p className="text-sm text-dark-600">
                                  {rx.dosage} - {rx.frequency} por {rx.duration}
                                </p>
                                {rx.instructions && (
                                  <p className="text-sm text-dark-500 mt-1">
                                    {rx.instructions}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {record.exams.length > 0 && (
                        <div>
                          <h4 className="text-sm font-medium text-dark-500 mb-2 flex items-center gap-2">
                            <DocumentIcon className="w-4 h-4" />
                            Exames
                          </h4>
                          <div className="space-y-2">
                            {record.exams.map((exam) => (
                              <div
                                key={exam.id}
                                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                              >
                                <span className="font-medium text-dark-900">
                                  {exam.examName}
                                </span>
                                <span
                                  className={`px-2 py-1 text-xs font-medium rounded-full ${
                                    exam.status === 'completed'
                                      ? 'bg-green-100 text-green-700'
                                      : 'bg-yellow-100 text-yellow-700'
                                  }`}
                                >
                                  {exam.status === 'completed' ? 'Concluído' : 'Solicitado'}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-white rounded-xl p-8 shadow-sm text-center">
                  <ClipboardIcon className="w-12 h-12 text-dark-300 mx-auto mb-4" />
                  <p className="text-dark-500">Nenhum registro encontrado para este paciente</p>
                  <button
                    onClick={() => setShowNewRecord(true)}
                    className="mt-4 text-primary-600 font-medium hover:underline"
                  >
                    Criar primeiro registro
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="bg-white rounded-xl p-12 shadow-sm text-center">
              <ClipboardIcon className="w-16 h-16 text-dark-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-dark-900 mb-2">
                Selecione um paciente
              </h3>
              <p className="text-dark-500">
                Escolha um paciente na lista ao lado para visualizar seu prontuário
              </p>
            </div>
          )}
        </div>
      </div>

      {/* New Record Modal */}
      {showNewRecord && selectedPatient && (
        <div className="fixed inset-0 bg-dark-900/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-dark-900">
                Nova Evolução - {selectedPatient.name}
              </h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1">
                  Anamnese
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Queixa principal, história da doença atual..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1">
                  Exame Físico / Evolução
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Achados do exame físico, evolução clínica..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1">
                    CID-10
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Ex: R51 - Cefaleia"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 mb-1">
                    Data
                  </label>
                  <input
                    type="date"
                    defaultValue="2026-03-18"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <h3 className="font-medium text-dark-900 mb-3">Prescrição</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="md:col-span-2">
                    <input
                      type="text"
                      placeholder="Medicamento"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Posologia"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <button className="w-full px-4 py-2 border border-primary-300 text-primary-600 rounded-lg hover:bg-primary-50">
                      Adicionar
                    </button>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <h3 className="font-medium text-dark-900 mb-3">Solicitação de Exames</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2">
                    <input
                      type="text"
                      placeholder="Nome do exame"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <button className="w-full px-4 py-2 border border-primary-300 text-primary-600 rounded-lg hover:bg-primary-50">
                      Adicionar
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setShowNewRecord(false)}
                className="px-4 py-2 text-dark-600 hover:bg-gray-100 rounded-lg"
              >
                Cancelar
              </button>
              <button
                onClick={() => setShowNewRecord(false)}
                className="px-4 py-2 bg-gradient-primary text-white rounded-lg hover:opacity-90"
              >
                Salvar Evolução
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
