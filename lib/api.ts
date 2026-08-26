const GATEWAY_URL = process.env.NEXT_PUBLIC_GATEWAY_URL || "http://localhost:8080";

export interface Patient {
  id?: number;
  name: string;
  email: string;
  phone: string;
  gender?: string;
  dateOfBirth?: string;
  address?: string;
  profilePhotoUrl?: string;
  medicalReportUrl?: string;
  createdAt?: string;
}

export interface Doctor {
  id?: string;
  name: string;
  email: string;
  phone: string;
  specialization: string;
  hospital?: string;
  consultationFee: number;
  availableDays?: string[];
  timeSlots?: string[];
  status?: string;
}

export interface Appointment {
  id?: number;
  patientId: number;
  doctorId: string;
  appointmentDate: string;
  timeSlot: string;
  status?: string;
  notes?: string;
  fee?: number;
  createdAt?: string;
  patient?: Patient;
  doctor?: Doctor;
}

// Patient API
export async function getPatients(): Promise<Patient[]> {
  const res = await fetch(`${GATEWAY_URL}/api/v1/patients`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch patients');
  return res.json();
}

export async function createPatient(data: FormData): Promise<Patient> {
  const res = await fetch(`${GATEWAY_URL}/api/v1/patients`, {
    method: 'POST',
    body: data,
  });
  if (!res.ok) throw new Error('Failed to create patient');
  return res.json();
}

export async function deletePatient(id: number): Promise<void> {
  const res = await fetch(`${GATEWAY_URL}/api/v1/patients/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete patient');
}

// Doctor API
export async function getDoctors(specialization?: string): Promise<Doctor[]> {
  const url = specialization 
    ? `${GATEWAY_URL}/api/v1/doctors?specialization=${encodeURIComponent(specialization)}`
    : `${GATEWAY_URL}/api/v1/doctors`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch doctors');
  return res.json();
}

export async function createDoctor(data: Partial<Doctor>): Promise<Doctor> {
  const res = await fetch(`${GATEWAY_URL}/api/v1/doctors`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create doctor');
  return res.json();
}

export async function deleteDoctor(id: string): Promise<void> {
  const res = await fetch(`${GATEWAY_URL}/api/v1/doctors/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete doctor');
}

// Appointment API
export async function getAppointments(): Promise<Appointment[]> {
  const res = await fetch(`${GATEWAY_URL}/api/v1/appointments`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch appointments');
  return res.json();
}

export async function createAppointment(data: Partial<Appointment>): Promise<Appointment> {
  const res = await fetch(`${GATEWAY_URL}/api/v1/appointments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create appointment');
  return res.json();
}

export async function updateAppointmentStatus(id: number, status: string): Promise<Appointment> {
  const res = await fetch(`${GATEWAY_URL}/api/v1/appointments/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error('Failed to update appointment status');
  return res.json();
}
