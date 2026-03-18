import { Patient, Doctor, Appointment, MedicalRecord, BillingGuide, FinancialTransaction, InventoryItem, DashboardStats } from '@/types';

export const patients: Patient[] = [
  { id: 'p1', name: 'Maria Silva Santos', cpf: '123.456.789-00', birthDate: '1985-03-15', gender: 'F', phone: '(11) 98765-4321', email: 'maria.silva@email.com', address: 'Rua das Flores, 123 - São Paulo, SP', healthInsurance: 'Unimed', healthInsuranceNumber: '0123456789', createdAt: '2024-01-10' },
  { id: 'p2', name: 'João Pedro Oliveira', cpf: '987.654.321-00', birthDate: '1978-08-22', gender: 'M', phone: '(11) 91234-5678', email: 'joao.pedro@email.com', address: 'Av. Brasil, 456 - São Paulo, SP', healthInsurance: 'Bradesco Saúde', healthInsuranceNumber: '9876543210', createdAt: '2024-02-05' },
  { id: 'p3', name: 'Ana Carolina Lima', cpf: '456.789.123-00', birthDate: '1990-12-01', gender: 'F', phone: '(11) 94567-8901', email: 'ana.lima@email.com', address: 'Rua Augusta, 789 - São Paulo, SP', healthInsurance: 'SulAmérica', healthInsuranceNumber: '4567891230', createdAt: '2024-03-12' },
  { id: 'p4', name: 'Carlos Eduardo Ferreira', cpf: '321.654.987-00', birthDate: '1965-05-30', gender: 'M', phone: '(11) 97890-1234', email: 'carlos.ferreira@email.com', address: 'Rua Oscar Freire, 321 - São Paulo, SP', healthInsurance: 'Amil', healthInsuranceNumber: '3216549870', createdAt: '2024-01-25' },
  { id: 'p5', name: 'Fernanda Costa Souza', cpf: '654.321.987-00', birthDate: '1995-07-18', gender: 'F', phone: '(11) 93456-7890', email: 'fernanda.souza@email.com', address: 'Av. Paulista, 1000 - São Paulo, SP', createdAt: '2024-04-02' },
];

export const doctors: Doctor[] = [
  { id: 'd1', name: 'Dr. Roberto Almeida', crm: 'CRM-SP 123456', specialty: 'Clínica Geral', phone: '(11) 99999-1111', email: 'roberto.almeida@clinica.com', status: 'active' },
  { id: 'd2', name: 'Dra. Juliana Martins', crm: 'CRM-SP 234567', specialty: 'Cardiologia', phone: '(11) 99999-2222', email: 'juliana.martins@clinica.com', status: 'active' },
  { id: 'd3', name: 'Dr. Marcos Pereira', crm: 'CRM-SP 345678', specialty: 'Ortopedia', phone: '(11) 99999-3333', email: 'marcos.pereira@clinica.com', status: 'active' },
  { id: 'd4', name: 'Dra. Patrícia Santos', crm: 'CRM-SP 456789', specialty: 'Dermatologia', phone: '(11) 99999-4444', email: 'patricia.santos@clinica.com', status: 'active' },
  { id: 'd5', name: 'Dr. André Costa', crm: 'CRM-SP 567890', specialty: 'Pediatria', phone: '(11) 99999-5555', email: 'andre.costa@clinica.com', status: 'active' },
];

export const appointments: Appointment[] = [
  { id: 'a1', patientId: 'p1', patientName: 'Maria Silva Santos', doctorId: 'd1', doctorName: 'Dr. Roberto Almeida', specialty: 'Clínica Geral', date: '2026-03-18', time: '08:00', status: 'confirmed', type: 'consultation', healthInsurance: 'Unimed' },
  { id: 'a2', patientId: 'p2', patientName: 'João Pedro Oliveira', doctorId: 'd2', doctorName: 'Dra. Juliana Martins', specialty: 'Cardiologia', date: '2026-03-18', time: '09:00', status: 'scheduled', type: 'return', healthInsurance: 'Bradesco Saúde' },
  { id: 'a3', patientId: 'p3', patientName: 'Ana Carolina Lima', doctorId: 'd3', doctorName: 'Dr. Marcos Pereira', specialty: 'Ortopedia', date: '2026-03-18', time: '10:00', status: 'in_progress', type: 'consultation', healthInsurance: 'SulAmérica' },
  { id: 'a4', patientId: 'p4', patientName: 'Carlos Eduardo Ferreira', doctorId: 'd1', doctorName: 'Dr. Roberto Almeida', specialty: 'Clínica Geral', date: '2026-03-18', time: '11:00', status: 'scheduled', type: 'consultation', healthInsurance: 'Amil' },
  { id: 'a5', patientId: 'p5', patientName: 'Fernanda Costa Souza', doctorId: 'd4', doctorName: 'Dra. Patrícia Santos', specialty: 'Dermatologia', date: '2026-03-18', time: '14:00', status: 'scheduled', type: 'consultation' },
  { id: 'a6', patientId: 'p1', patientName: 'Maria Silva Santos', doctorId: 'd5', doctorName: 'Dr. André Costa', specialty: 'Pediatria', date: '2026-03-19', time: '08:30', status: 'scheduled', type: 'exam', healthInsurance: 'Unimed' },
  { id: 'a7', patientId: 'p2', patientName: 'João Pedro Oliveira', doctorId: 'd2', doctorName: 'Dra. Juliana Martins', specialty: 'Cardiologia', date: '2026-03-19', time: '10:00', status: 'scheduled', type: 'procedure', healthInsurance: 'Bradesco Saúde' },
];

export const medicalRecords: MedicalRecord[] = [
  {
    id: 'mr1',
    patientId: 'p1',
    patientName: 'Maria Silva Santos',
    doctorId: 'd1',
    doctorName: 'Dr. Roberto Almeida',
    date: '2026-03-10',
    anamnesis: 'Paciente relata dor de cabeça frequente há 2 semanas, principalmente no período da tarde. Nega febre ou outros sintomas.',
    evolution: 'Exame físico sem alterações. PA: 120/80 mmHg. FC: 72 bpm. Orientada sobre hidratação e repouso.',
    cid10: 'R51 - Cefaleia',
    prescriptions: [
      { id: 'rx1', medication: 'Paracetamol 750mg', dosage: '1 comprimido', frequency: 'a cada 6 horas', duration: '5 dias', instructions: 'Tomar em caso de dor' }
    ],
    exams: [
      { id: 'ex1', examName: 'Hemograma Completo', status: 'completed', requestDate: '2026-03-10', resultDate: '2026-03-12' }
    ]
  },
  {
    id: 'mr2',
    patientId: 'p2',
    patientName: 'João Pedro Oliveira',
    doctorId: 'd2',
    doctorName: 'Dra. Juliana Martins',
    date: '2026-03-15',
    anamnesis: 'Paciente com histórico de hipertensão, em acompanhamento. Relata boa adesão ao tratamento.',
    evolution: 'PA controlada: 130/85 mmHg. Mantido esquema terapêutico atual. Retorno em 30 dias.',
    cid10: 'I10 - Hipertensão essencial',
    prescriptions: [
      { id: 'rx2', medication: 'Losartana 50mg', dosage: '1 comprimido', frequency: '1x ao dia', duration: '30 dias', instructions: 'Tomar pela manhã' }
    ],
    exams: [
      { id: 'ex2', examName: 'Eletrocardiograma', status: 'requested', requestDate: '2026-03-15' }
    ]
  },
];

export const billingGuides: BillingGuide[] = [
  {
    id: 'bg1',
    guideNumber: 'GUIA-2026-001',
    patientId: 'p1',
    patientName: 'Maria Silva Santos',
    healthInsurance: 'Unimed',
    type: 'consultation',
    procedures: [
      { code: '10101012', description: 'Consulta em consultório', quantity: 1, unitValue: 150.00, totalValue: 150.00 }
    ],
    totalValue: 150.00,
    status: 'approved',
    createdAt: '2026-03-10',
    sentAt: '2026-03-11'
  },
  {
    id: 'bg2',
    guideNumber: 'GUIA-2026-002',
    patientId: 'p2',
    patientName: 'João Pedro Oliveira',
    healthInsurance: 'Bradesco Saúde',
    type: 'sadt',
    procedures: [
      { code: '40301630', description: 'Eletrocardiograma', quantity: 1, unitValue: 85.00, totalValue: 85.00 },
      { code: '40304361', description: 'Ecocardiograma', quantity: 1, unitValue: 320.00, totalValue: 320.00 }
    ],
    totalValue: 405.00,
    status: 'pending',
    createdAt: '2026-03-15'
  },
  {
    id: 'bg3',
    guideNumber: 'GUIA-2026-003',
    patientId: 'p3',
    patientName: 'Ana Carolina Lima',
    healthInsurance: 'SulAmérica',
    type: 'consultation',
    procedures: [
      { code: '10101012', description: 'Consulta em consultório', quantity: 1, unitValue: 180.00, totalValue: 180.00 }
    ],
    totalValue: 180.00,
    status: 'denied',
    createdAt: '2026-03-12',
    sentAt: '2026-03-13'
  },
];

export const financialTransactions: FinancialTransaction[] = [
  { id: 'ft1', type: 'income', category: 'Consultas', description: 'Faturamento Unimed - Março', value: 15000.00, dueDate: '2026-04-10', status: 'pending' },
  { id: 'ft2', type: 'income', category: 'Exames', description: 'Faturamento Bradesco - Março', value: 8500.00, dueDate: '2026-04-15', status: 'pending' },
  { id: 'ft3', type: 'income', category: 'Particular', description: 'Consultas particulares', value: 3200.00, dueDate: '2026-03-18', paymentDate: '2026-03-18', status: 'paid' },
  { id: 'ft4', type: 'expense', category: 'Salários', description: 'Folha de pagamento', value: 25000.00, dueDate: '2026-03-05', paymentDate: '2026-03-05', status: 'paid' },
  { id: 'ft5', type: 'expense', category: 'Aluguel', description: 'Aluguel do consultório', value: 5000.00, dueDate: '2026-03-10', paymentDate: '2026-03-10', status: 'paid' },
  { id: 'ft6', type: 'expense', category: 'Materiais', description: 'Materiais de consumo', value: 1500.00, dueDate: '2026-03-20', status: 'pending' },
  { id: 'ft7', type: 'expense', category: 'Energia', description: 'Conta de luz', value: 800.00, dueDate: '2026-03-15', status: 'overdue' },
];

export const inventoryItems: InventoryItem[] = [
  { id: 'inv1', code: 'MED001', name: 'Paracetamol 750mg', category: 'medication', unit: 'comprimido', currentStock: 500, minStock: 100, maxStock: 1000, unitCost: 0.15, expirationDate: '2027-06-30', batch: 'LOTE2025A' },
  { id: 'inv2', code: 'MED002', name: 'Dipirona 500mg', category: 'medication', unit: 'comprimido', currentStock: 80, minStock: 100, maxStock: 800, unitCost: 0.12, expirationDate: '2027-03-15', batch: 'LOTE2025B' },
  { id: 'inv3', code: 'MAT001', name: 'Luva de procedimento M', category: 'material', unit: 'caixa', currentStock: 25, minStock: 10, maxStock: 50, unitCost: 35.00 },
  { id: 'inv4', code: 'MAT002', name: 'Seringa 10ml', category: 'material', unit: 'unidade', currentStock: 200, minStock: 50, maxStock: 500, unitCost: 0.80 },
  { id: 'inv5', code: 'MAT003', name: 'Gaze estéril', category: 'material', unit: 'pacote', currentStock: 45, minStock: 20, maxStock: 100, unitCost: 8.50 },
  { id: 'inv6', code: 'EQP001', name: 'Estetoscópio', category: 'equipment', unit: 'unidade', currentStock: 5, minStock: 2, maxStock: 10, unitCost: 180.00 },
];

export const getDashboardStats = (): DashboardStats => ({
  todayAppointments: appointments.filter(a => a.date === '2026-03-18').length,
  weekAppointments: appointments.length,
  monthRevenue: financialTransactions.filter(t => t.type === 'income' && t.status === 'paid').reduce((sum, t) => sum + t.value, 0),
  pendingBillings: billingGuides.filter(b => b.status === 'pending').length,
  lowStockItems: inventoryItems.filter(i => i.currentStock < i.minStock).length,
  pendingExams: medicalRecords.flatMap(r => r.exams).filter(e => e.status === 'requested').length,
});

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('pt-BR');
};

export const formatCPF = (cpf: string): string => {
  return cpf;
};
