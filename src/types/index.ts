export interface Patient {
  id: string;
  name: string;
  cpf: string;
  birthDate: string;
  gender: 'M' | 'F';
  phone: string;
  email: string;
  address: string;
  healthInsurance?: string;
  healthInsuranceNumber?: string;
  createdAt: string;
}

export interface Doctor {
  id: string;
  name: string;
  crm: string;
  specialty: string;
  phone: string;
  email: string;
  status: 'active' | 'inactive';
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  status: 'scheduled' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled' | 'no_show';
  type: 'consultation' | 'return' | 'exam' | 'procedure';
  healthInsurance?: string;
  notes?: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  anamnesis: string;
  evolution: string;
  cid10?: string;
  prescriptions: Prescription[];
  exams: ExamRequest[];
}

export interface Prescription {
  id: string;
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
}

export interface ExamRequest {
  id: string;
  examName: string;
  status: 'requested' | 'scheduled' | 'completed' | 'cancelled';
  requestDate: string;
  resultDate?: string;
}

export interface BillingGuide {
  id: string;
  guideNumber: string;
  patientId: string;
  patientName: string;
  healthInsurance: string;
  type: 'consultation' | 'sadt' | 'hospitalization';
  procedures: BillingProcedure[];
  totalValue: number;
  status: 'pending' | 'sent' | 'approved' | 'denied' | 'appealed';
  createdAt: string;
  sentAt?: string;
}

export interface BillingProcedure {
  code: string;
  description: string;
  quantity: number;
  unitValue: number;
  totalValue: number;
}

export interface FinancialTransaction {
  id: string;
  type: 'income' | 'expense';
  category: string;
  description: string;
  value: number;
  dueDate: string;
  paymentDate?: string;
  status: 'pending' | 'paid' | 'overdue' | 'cancelled';
}

export interface InventoryItem {
  id: string;
  code: string;
  name: string;
  category: 'medication' | 'material' | 'equipment';
  unit: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  unitCost: number;
  expirationDate?: string;
  batch?: string;
}

export interface DashboardStats {
  todayAppointments: number;
  weekAppointments: number;
  monthRevenue: number;
  pendingBillings: number;
  lowStockItems: number;
  pendingExams: number;
}
