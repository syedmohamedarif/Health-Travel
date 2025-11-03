import { HealthCondition } from '../types';

export const healthConditions: HealthCondition[] = [
  {
    id: 'asthma',
    name: 'Asthma',
    severity: 'medium',
    restrictions: ['high-altitude', 'poor-air-quality', 'extreme-sports']
  },
  {
    id: 'heart-disease',
    name: 'Heart Disease',
    severity: 'high',
    restrictions: ['high-altitude', 'extreme-sports', 'high-intensity-activities']
  },
  {
    id: 'diabetes',
    name: 'Diabetes',
    severity: 'medium',
    restrictions: ['irregular-meals', 'extreme-temperatures']
  },
  {
    id: 'mobility-impairment',
    name: 'Mobility Impairment',
    severity: 'medium',
    restrictions: ['non-accessible-venues', 'hiking', 'stairs']
  },
  {
    id: 'food-allergies',
    name: 'Food Allergies',
    severity: 'high',
    restrictions: ['limited-dietary-options']
  },
  {
    id: 'epilepsy',
    name: 'Epilepsy',
    severity: 'high',
    restrictions: ['flashing-lights', 'extreme-sports', 'swimming-alone']
  },
  {
    id: 'arthritis',
    name: 'Arthritis',
    severity: 'medium',
    restrictions: ['cold-weather', 'excessive-walking', 'heavy-lifting']
  }
];