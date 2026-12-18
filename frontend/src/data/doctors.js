// Fictional data for frontend development only.
// Availability represents recurring weekdays.

export const doctors = [
  {
    id: 1,
    name: 'Dr. Ayesha Rahman',
    specialty: 'Cardiology',
    qualification: 'MBBS, MD',
    location: 'Dhaka',
    experience: 12,
    fee: 1200,
    availableDays: [0, 1, 2, 3, 4],
  },
  {
    id: 2,
    name: 'Dr. Farhan Ahmed',
    specialty: 'Neurology',
    qualification: 'MBBS, FCPS',
    location: 'Chattogram',
    experience: 10,
    fee: 1000,
    availableDays: [0, 2, 4, 6],
  },
  {
    id: 3,
    name: 'Dr. Nusrat Jahan',
    specialty: 'Dermatology',
    qualification: 'MBBS, DDV',
    location: 'Dhaka',
    experience: 8,
    fee: 800,
    availableDays: [1, 2, 3, 4, 6],
  },
  {
    id: 4,
    name: 'Dr. Tanvir Hasan',
    specialty: 'Orthopedics',
    qualification: 'MBBS, MS',
    location: 'Sylhet',
    experience: 15,
    fee: 1500,
    availableDays: [0, 1, 3, 5],
  },
  {
    id: 5,
    name: 'Dr. Sadia Islam',
    specialty: 'Pediatrics',
    qualification: 'MBBS, FCPS',
    location: 'Rajshahi',
    experience: 9,
    fee: 900,
    availableDays: [0, 2, 3, 4, 6],
  },
  {
    id: 6,
    name: 'Dr. Mahin Chowdhury',
    specialty: 'General Medicine',
    qualification: 'MBBS, MD',
    location: 'Chattogram',
    experience: 11,
    fee: 700,
    availableDays: [0, 1, 2, 3, 4, 6],
  },
  {
    id: 7,
    name: 'Dr. Samira Akter',
    specialty: 'Gynecology',
    qualification: 'MBBS, FCPS',
    location: 'Khulna',
    experience: 13,
    fee: 1100,
    availableDays: [0, 1, 3, 4],
  },
  {
    id: 8,
    name: 'Dr. Imran Karim',
    specialty: 'Dentistry',
    qualification: 'BDS, FCPS',
    location: 'Dhaka',
    experience: 7,
    fee: 600,
    availableDays: [1, 2, 4, 6],
  },
]

export const specialties = [
  ...new Set(doctors.map((doctor) => doctor.specialty)),
].sort()

export const locations = [
  ...new Set(doctors.map((doctor) => doctor.location)),
].sort()