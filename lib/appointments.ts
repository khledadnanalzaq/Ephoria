export interface Appointment {
  id: string
  name: string
  phone: string
  service: string
  date: string
  status: 'قيد الانتظار' | 'مؤكد' | 'تم' | 'ألغي'
}

const STORAGE_KEY = 'ephoria_appointments'

const defaultAppointments: Appointment[] = [
  { id: '1', name: 'نورة الأحمد', phone: '٠٥٥ XXXXXXX', service: 'جلدية وتجميل', date: '٢٠٢٦-٠٧-١٦', status: 'قيد الانتظار' },
  { id: '2', name: 'سارة العتيبي', phone: '٠٥٠ XXXXXXX', service: 'ليزر', date: '٢٠٢٦-٠٧-١٦', status: 'مؤكد' },
  { id: '3', name: 'ريم الشمري', phone: '٠٥٦ XXXXXXX', service: 'بشرة', date: '٢٠٢٦-٠٧-١٥', status: 'تم' },
  { id: '4', name: 'هديل القحطاني', phone: '٠٥٤ XXXXXXX', service: 'ليزر', date: '٢٠٢٦-٠٧-١٥', status: 'تم' },
  { id: '5', name: 'نوف الدوسري', phone: '٠٥٣ XXXXXXX', service: 'جلدية وتجميل', date: '٢٠٢٦-٠٧-١٤', status: 'ألغي' },
]

export function getAppointments(): Appointment[] {
  if (typeof window === 'undefined') return []
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) return JSON.parse(stored)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultAppointments))
  return defaultAppointments
}

export function addAppointment(appt: Omit<Appointment, 'id' | 'date' | 'status'>): Appointment[] {
  const appointments = getAppointments()
  const newAppt: Appointment = {
    ...appt,
    id: Date.now().toString(),
    date: new Date().toLocaleDateString('ar-SA'),
    status: 'قيد الانتظار',
  }
  appointments.unshift(newAppt)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments))
  return appointments
}

export function updateAppointmentStatus(id: string, status: Appointment['status']): Appointment[] {
  const appointments = getAppointments()
  const index = appointments.findIndex((a) => a.id === id)
  if (index !== -1) {
    appointments[index].status = status
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments))
  }
  return appointments
}

export function deleteAppointment(id: string): Appointment[] {
  const appointments = getAppointments().filter((a) => a.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments))
  return appointments
}
