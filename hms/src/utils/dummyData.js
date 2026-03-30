export const doctors = [
  { id: 1, name: 'Dr. Aisha Khan', specialty: 'Cardiologist', experience: 12, rating: 4.9, patients: 1200, fee: 500, available: true, image: 'https://i.pravatar.cc/150?img=47', education: 'MBBS, MD - AIIMS Delhi', about: 'Specialist in cardiac care with 12+ years of experience.', slots: ['09:00 AM','10:00 AM','11:00 AM','02:00 PM','03:00 PM'] },
  { id: 2, name: 'Dr. Rahul Sharma', specialty: 'Neurologist', experience: 8, rating: 4.7, patients: 980, fee: 600, available: true, image: 'https://i.pravatar.cc/150?img=68', education: 'MBBS, DM - PGI Chandigarh', about: 'Expert in neurological disorders and brain health.', slots: ['09:30 AM','11:30 AM','01:00 PM','04:00 PM'] },
  { id: 3, name: 'Dr. Priya Mehta', specialty: 'Pediatrician', experience: 6, rating: 4.8, patients: 1500, fee: 400, available: true, image: 'https://i.pravatar.cc/150?img=45', education: 'MBBS, DCH - Mumbai', about: 'Dedicated to child health and wellness.', slots: ['08:00 AM','09:00 AM','10:30 AM','02:30 PM'] },
  { id: 4, name: 'Dr. Vikram Singh', specialty: 'Orthopedic', experience: 15, rating: 4.6, patients: 2000, fee: 700, available: false, image: 'https://i.pravatar.cc/150?img=65', education: 'MBBS, MS Ortho - KEM Hospital', about: 'Specializes in joint replacement and sports injuries.', slots: ['10:00 AM','12:00 PM','03:00 PM'] },
  { id: 5, name: 'Dr. Sunita Patel', specialty: 'Dermatologist', experience: 9, rating: 4.9, patients: 1100, fee: 550, available: true, image: 'https://i.pravatar.cc/150?img=48', education: 'MBBS, DVD - Skin Specialist', about: 'Expert in skin conditions and cosmetic dermatology.', slots: ['09:00 AM','11:00 AM','02:00 PM','05:00 PM'] },
  { id: 6, name: 'Dr. Arjun Nair', specialty: 'General Physician', experience: 5, rating: 4.5, patients: 800, fee: 300, available: true, image: 'https://i.pravatar.cc/150?img=70', education: 'MBBS - Medical College Kochi', about: 'Primary care physician for all general health concerns.', slots: ['08:30 AM','10:30 AM','01:30 PM','04:30 PM'] },
];

export const appointments = [
  { id: 1, patientName: 'Amit Verma', doctorName: 'Dr. Aisha Khan', specialty: 'Cardiologist', date: '2024-01-20', time: '10:00 AM', status: 'confirmed', fee: 500, type: 'In-Person' },
  { id: 2, patientName: 'Sara Khan', doctorName: 'Dr. Priya Mehta', specialty: 'Pediatrician', date: '2024-01-22', time: '09:00 AM', status: 'pending', fee: 400, type: 'Video' },
  { id: 3, patientName: 'Ravi Kumar', doctorName: 'Dr. Rahul Sharma', specialty: 'Neurologist', date: '2024-01-18', time: '11:30 AM', status: 'completed', fee: 600, type: 'In-Person' },
  { id: 4, patientName: 'Meera Shah', doctorName: 'Dr. Sunita Patel', specialty: 'Dermatologist', date: '2024-01-25', time: '02:00 PM', status: 'confirmed', fee: 550, type: 'In-Person' },
  { id: 5, patientName: 'Kunal Joshi', doctorName: 'Dr. Arjun Nair', specialty: 'General Physician', date: '2024-01-19', time: '08:30 AM', status: 'cancelled', fee: 300, type: 'Video' },
  { id: 6, patientName: 'Pooja Iyer', doctorName: 'Dr. Vikram Singh', specialty: 'Orthopedic', date: '2024-01-28', time: '03:00 PM', status: 'pending', fee: 700, type: 'In-Person' },
];

export const prescriptions = [
  { id: 1, doctorName: 'Dr. Aisha Khan', date: '2024-01-15', diagnosis: 'Hypertension', medicines: [{ name: 'Amlodipine', dose: '5mg', frequency: 'Once daily', duration: '30 days' }, { name: 'Metoprolol', dose: '25mg', frequency: 'Twice daily', duration: '30 days' }], notes: 'Low salt diet, regular exercise, follow up after 1 month.' },
  { id: 2, doctorName: 'Dr. Rahul Sharma', date: '2024-01-10', diagnosis: 'Migraine', medicines: [{ name: 'Sumatriptan', dose: '50mg', frequency: 'As needed', duration: '10 tablets' }, { name: 'Propranolol', dose: '40mg', frequency: 'Once daily', duration: '15 days' }], notes: 'Avoid bright lights and loud sounds. Rest in dark room during attacks.' },
  { id: 3, doctorName: 'Dr. Priya Mehta', date: '2024-01-05', diagnosis: 'Upper Respiratory Infection', medicines: [{ name: 'Amoxicillin', dose: '250mg', frequency: 'Thrice daily', duration: '7 days' }, { name: 'Paracetamol', dose: '500mg', frequency: 'As needed', duration: '5 days' }], notes: 'Plenty of fluids, rest. If no improvement in 3 days, revisit.' },
];

export const users = [
  { id: 1, name: 'Amit Verma', email: 'amit@example.com', role: 'patient', joined: '2023-06-15', status: 'active' },
  { id: 2, name: 'Sara Khan', email: 'sara@example.com', role: 'patient', joined: '2023-08-20', status: 'active' },
  { id: 3, name: 'Dr. Aisha Khan', email: 'aisha.doc@example.com', role: 'doctor', joined: '2023-01-10', status: 'active' },
  { id: 4, name: 'Dr. Rahul Sharma', email: 'rahul.doc@example.com', role: 'doctor', joined: '2023-02-05', status: 'active' },
  { id: 5, name: 'Admin User', email: 'admin@medicare.com', role: 'admin', joined: '2023-01-01', status: 'active' },
];

export const adminStats = { totalDoctors: 24, totalPatients: 1280, todayAppointments: 47, totalRevenue: 284500 };
export const doctorStats = { todayAppointments: 8, totalPatients: 1200, pendingReports: 3, rating: 4.9 };
export const patientStats = { upcomingAppointments: 2, totalVisits: 12, prescriptions: 3, reports: 5 };
