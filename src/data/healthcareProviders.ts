import { HealthcareProvider } from '../types';

export const healthcareProviders: HealthcareProvider[] = [
  // Mumbai Healthcare
  {
    id: 'kokilaben-mumbai',
    name: 'Kokilaben Dhirubhai Ambani Hospital',
    type: 'hospital',
    address: 'Rao Saheb Achutrao Patwardhan Marg, Four Bunglows, Andheri West',
    phone: '+91 22 4269 6969',
    city: 'Mumbai',
    state: 'Maharashtra',
    specialties: ['Cardiology', 'Neurology', 'Oncology', 'Emergency Care', 'Diabetes Care'],
    rating: 9.2,
    accessibility: true,
    emergencyServices: true,
    insuranceAccepted: ['Mediclaim', 'CGHS', 'ESI', 'Cashless']
  },
  {
    id: 'lilavati-mumbai',
    name: 'Lilavati Hospital and Research Centre',
    type: 'hospital',
    address: 'A-791, Bandra Reclamation, Bandra West',
    phone: '+91 22 2640 4040',
    city: 'Mumbai',
    state: 'Maharashtra',
    specialties: ['Cardiology', 'Orthopedics', 'Emergency Care', 'Pulmonology'],
    rating: 8.9,
    accessibility: true,
    emergencyServices: true,
    insuranceAccepted: ['Mediclaim', 'CGHS', 'Cashless']
  },
  {
    id: 'breach-candy-mumbai',
    name: 'Breach Candy Hospital Trust',
    type: 'hospital',
    address: '60A, Bhulabhai Desai Road, Breach Candy',
    phone: '+91 22 2367 1888',
    city: 'Mumbai',
    state: 'Maharashtra',
    specialties: ['Cardiology', 'Neurology', 'Emergency Care', 'Endocrinology'],
    rating: 9.0,
    accessibility: true,
    emergencyServices: true,
    insuranceAccepted: ['Mediclaim', 'CGHS', 'International Insurance']
  },

  // Delhi Healthcare
  {
    id: 'aiims-delhi',
    name: 'All India Institute of Medical Sciences (AIIMS)',
    type: 'hospital',
    address: 'Sri Aurobindo Marg, Ansari Nagar',
    phone: '+91 11 2658 8500',
    city: 'New Delhi',
    state: 'Delhi',
    specialties: ['Cardiology', 'Neurology', 'Emergency Care', 'All Specialties'],
    rating: 9.5,
    accessibility: true,
    emergencyServices: true,
    insuranceAccepted: ['CGHS', 'ESI', 'Ayushman Bharat']
  },
  {
    id: 'max-saket-delhi',
    name: 'Max Super Speciality Hospital, Saket',
    type: 'hospital',
    address: '1, 2, Press Enclave Road, Saket',
    phone: '+91 11 2651 5050',
    city: 'New Delhi',
    state: 'Delhi',
    specialties: ['Cardiology', 'Oncology', 'Neurology', 'Emergency Care'],
    rating: 9.1,
    accessibility: true,
    emergencyServices: true,
    insuranceAccepted: ['Mediclaim', 'CGHS', 'Cashless']
  },
  {
    id: 'fortis-escorts-delhi',
    name: 'Fortis Escorts Heart Institute',
    type: 'hospital',
    address: 'Okhla Road, New Delhi',
    phone: '+91 11 4713 5000',
    city: 'New Delhi',
    state: 'Delhi',
    specialties: ['Cardiology', 'Cardiac Surgery', 'Emergency Care'],
    rating: 9.3,
    accessibility: true,
    emergencyServices: true,
    insuranceAccepted: ['Mediclaim', 'CGHS', 'International Insurance']
  },

  // Bangalore Healthcare
  {
    id: 'manipal-bangalore',
    name: 'Manipal Hospital, Bangalore',
    type: 'hospital',
    address: '98, Rustum Bagh, Airport Road',
    phone: '+91 80 2502 4444',
    city: 'Bangalore',
    state: 'Karnataka',
    specialties: ['Cardiology', 'Neurology', 'Oncology', 'Emergency Care'],
    rating: 9.0,
    accessibility: true,
    emergencyServices: true,
    insuranceAccepted: ['Mediclaim', 'CGHS', 'Cashless']
  },
  {
    id: 'narayana-bangalore',
    name: 'Narayana Health City',
    type: 'hospital',
    address: '258/A, Bommasandra Industrial Area, Anekal Taluk',
    phone: '+91 80 7122 2200',
    city: 'Bangalore',
    state: 'Karnataka',
    specialties: ['Cardiology', 'Neurology', 'Oncology', 'Emergency Care'],
    rating: 8.8,
    accessibility: true,
    emergencyServices: true,
    insuranceAccepted: ['Mediclaim', 'ESI', 'Ayushman Bharat']
  },

  // Chennai Healthcare
  {
    id: 'apollo-chennai',
    name: 'Apollo Hospitals, Chennai',
    type: 'hospital',
    address: '21, Greams Lane, Off Greams Road',
    phone: '+91 44 2829 3333',
    city: 'Chennai',
    state: 'Tamil Nadu',
    specialties: ['Cardiology', 'Neurology', 'Oncology', 'Emergency Care', 'Transplants'],
    rating: 9.4,
    accessibility: true,
    emergencyServices: true,
    insuranceAccepted: ['Mediclaim', 'CGHS', 'International Insurance']
  },
  {
    id: 'fortis-malar-chennai',
    name: 'Fortis Malar Hospital',
    type: 'hospital',
    address: '52, 1st Main Road, Gandhi Nagar, Adyar',
    phone: '+91 44 4289 2222',
    city: 'Chennai',
    state: 'Tamil Nadu',
    specialties: ['Cardiology', 'Neurology', 'Emergency Care', 'Orthopedics'],
    rating: 8.9,
    accessibility: true,
    emergencyServices: true,
    insuranceAccepted: ['Mediclaim', 'CGHS', 'Cashless']
  },

  // Hyderabad Healthcare
  {
    id: 'apollo-hyderabad',
    name: 'Apollo Hospitals, Hyderabad',
    type: 'hospital',
    address: 'Jubilee Hills, Road No. 72',
    phone: '+91 40 2360 7777',
    city: 'Hyderabad',
    state: 'Telangana',
    specialties: ['Cardiology', 'Neurology', 'Oncology', 'Emergency Care'],
    rating: 9.2,
    accessibility: true,
    emergencyServices: true,
    insuranceAccepted: ['Mediclaim', 'CGHS', 'International Insurance']
  },
  {
    id: 'care-hyderabad',
    name: 'CARE Hospitals, Banjara Hills',
    type: 'hospital',
    address: 'Road No. 1, Banjara Hills',
    phone: '+91 40 6165 6565',
    city: 'Hyderabad',
    state: 'Telangana',
    specialties: ['Cardiology', 'Neurology', 'Emergency Care', 'Diabetes Care'],
    rating: 8.7,
    accessibility: true,
    emergencyServices: true,
    insuranceAccepted: ['Mediclaim', 'ESI', 'Cashless']
  },

  // Kerala Healthcare
  {
    id: 'aster-medcity-kochi',
    name: 'Aster Medcity',
    type: 'hospital',
    address: 'Kuttisahib Road, Near Kothad Bridge, South Chittoor',
    phone: '+91 484 6699 999',
    city: 'Kochi',
    state: 'Kerala',
    specialties: ['Cardiology', 'Neurology', 'Oncology', 'Emergency Care'],
    rating: 9.1,
    accessibility: true,
    emergencyServices: true,
    insuranceAccepted: ['Mediclaim', 'CGHS', 'International Insurance']
  },
  {
    id: 'amrita-kochi',
    name: 'Amrita Institute of Medical Sciences',
    type: 'hospital',
    address: 'AIMS Ponekkara P.O., Kochi',
    phone: '+91 484 280 1234',
    city: 'Kochi',
    state: 'Kerala',
    specialties: ['Cardiology', 'Neurology', 'Ayurveda', 'Emergency Care'],
    rating: 8.9,
    accessibility: true,
    emergencyServices: true,
    insuranceAccepted: ['Mediclaim', 'ESI', 'Ayushman Bharat']
  },

  // Pune Healthcare
  {
    id: 'ruby-hall-pune',
    name: 'Ruby Hall Clinic',
    type: 'hospital',
    address: '40, Sassoon Road, Pune',
    phone: '+91 20 2612 7100',
    city: 'Pune',
    state: 'Maharashtra',
    specialties: ['Cardiology', 'Neurology', 'Emergency Care', 'Orthopedics'],
    rating: 8.8,
    accessibility: true,
    emergencyServices: true,
    insuranceAccepted: ['Mediclaim', 'CGHS', 'Cashless']
  },
  {
    id: 'jehangir-pune',
    name: 'Jehangir Hospital',
    type: 'hospital',
    address: '32, Sassoon Road, Pune',
    phone: '+91 20 2605 5000',
    city: 'Pune',
    state: 'Maharashtra',
    specialties: ['Cardiology', 'Neurology', 'Emergency Care', 'Diabetes Care'],
    rating: 8.6,
    accessibility: true,
    emergencyServices: true,
    insuranceAccepted: ['Mediclaim', 'ESI', 'Cashless']
  },

  // Jaipur Healthcare
  {
    id: 'fortis-jaipur',
    name: 'Fortis Hospital, Jaipur',
    type: 'hospital',
    address: 'Jawahar Lal Nehru Marg, Malviya Nagar',
    phone: '+91 141 254 7000',
    city: 'Jaipur',
    state: 'Rajasthan',
    specialties: ['Cardiology', 'Neurology', 'Emergency Care', 'Orthopedics'],
    rating: 8.5,
    accessibility: true,
    emergencyServices: true,
    insuranceAccepted: ['Mediclaim', 'CGHS', 'Cashless']
  },

  // Goa Healthcare
  {
    id: 'manipal-goa',
    name: 'Manipal Hospital, Goa',
    type: 'hospital',
    address: 'Dona Paula, Panaji',
    phone: '+91 832 2840 000',
    city: 'Panaji',
    state: 'Goa',
    specialties: ['Cardiology', 'Emergency Care', 'General Medicine'],
    rating: 8.3,
    accessibility: true,
    emergencyServices: true,
    insuranceAccepted: ['Mediclaim', 'CGHS', 'Tourist Insurance']
  },

  // Pharmacies
  {
    id: 'apollo-pharmacy-mumbai',
    name: 'Apollo Pharmacy',
    type: 'pharmacy',
    address: 'Multiple locations across Mumbai',
    phone: '+91 22 6612 4444',
    city: 'Mumbai',
    state: 'Maharashtra',
    specialties: ['24/7 Service', 'Home Delivery', 'Prescription Medicines'],
    rating: 8.5,
    accessibility: true,
    emergencyServices: true,
    insuranceAccepted: ['Mediclaim', 'ESI']
  },
  {
    id: 'medplus-bangalore',
    name: 'MedPlus Pharmacy',
    type: 'pharmacy',
    address: 'Multiple locations across Bangalore',
    phone: '+91 80 4040 4040',
    city: 'Bangalore',
    state: 'Karnataka',
    specialties: ['24/7 Service', 'Online Orders', 'Health Checkups'],
    rating: 8.2,
    accessibility: true,
    emergencyServices: true,
    insuranceAccepted: ['Mediclaim', 'ESI']
  },

  // Diagnostic Centers
  {
    id: 'dr-lal-pathlabs-delhi',
    name: 'Dr. Lal PathLabs',
    type: 'diagnostic',
    address: 'Multiple locations across Delhi NCR',
    phone: '+91 11 3988 8888',
    city: 'New Delhi',
    state: 'Delhi',
    specialties: ['Blood Tests', 'Radiology', 'Health Packages', 'Home Collection'],
    rating: 8.7,
    accessibility: true,
    emergencyServices: false,
    insuranceAccepted: ['Mediclaim', 'CGHS', 'Corporate Tie-ups']
  },
  {
    id: 'thyrocare-mumbai',
    name: 'Thyrocare Technologies',
    type: 'diagnostic',
    address: 'Multiple locations across Mumbai',
    phone: '+91 22 2717 7777',
    city: 'Mumbai',
    state: 'Maharashtra',
    specialties: ['Thyroid Tests', 'Diabetes Screening', 'Health Packages'],
    rating: 8.4,
    accessibility: true,
    emergencyServices: false,
    insuranceAccepted: ['Mediclaim', 'Corporate Packages']
  }
];