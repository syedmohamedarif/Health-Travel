import { Activity } from '../types';

export const activities: Activity[] = [
  // Wellness & Spa Activities
  {
    id: 'ayurvedic-spa',
    name: 'Ayurvedic Spa Treatments',
    description: 'Traditional Indian wellness treatments with therapeutic oils and herbs.',
    riskLevel: 'low',
    suitableFor: ['diabetes', 'arthritis', 'heart-disease', 'asthma'],
    restrictions: [],
    duration: '2-4 hours',
    physicalDemand: 'low'
  },
  {
    id: 'yoga-meditation',
    name: 'Yoga & Meditation Sessions',
    description: 'Guided yoga classes and meditation in serene environments.',
    riskLevel: 'low',
    suitableFor: ['diabetes', 'heart-disease', 'epilepsy', 'asthma', 'arthritis'],
    restrictions: [],
    duration: '1-2 hours',
    physicalDemand: 'low'
  },
  {
    id: 'spa-therapy',
    name: 'Spa & Wellness Therapy',
    description: 'Relaxing spa treatments designed for therapeutic benefits.',
    riskLevel: 'low',
    suitableFor: ['diabetes', 'arthritis', 'heart-disease', 'asthma'],
    restrictions: [],
    duration: '2-4 hours',
    physicalDemand: 'low'
  },

  // Cultural Activities
  {
    id: 'heritage-walks',
    name: 'Heritage Walking Tours',
    description: 'Guided walks through historical sites with rest stops.',
    riskLevel: 'low',
    suitableFor: ['diabetes', 'heart-disease'],
    restrictions: ['mobility-impairment'],
    duration: '2-3 hours',
    physicalDemand: 'medium'
  },
  {
    id: 'cultural-tours',
    name: 'Cultural Tours',
    description: 'Guided tours of historical sites and museums.',
    riskLevel: 'low',
    suitableFor: ['mobility-impairment', 'diabetes', 'heart-disease'],
    restrictions: [],
    duration: '3-6 hours',
    physicalDemand: 'low'
  },
  {
    id: 'temple-visits',
    name: 'Temple & Spiritual Tours',
    description: 'Peaceful visits to temples and spiritual sites with wheelchair access.',
    riskLevel: 'low',
    suitableFor: ['diabetes', 'heart-disease', 'mobility-impairment', 'epilepsy'],
    restrictions: [],
    duration: '2-4 hours',
    physicalDemand: 'low'
  },
  {
    id: 'art-workshops',
    name: 'Traditional Art Workshops',
    description: 'Learn Indian arts and crafts in accessible studios.',
    riskLevel: 'low',
    suitableFor: ['mobility-impairment', 'arthritis', 'diabetes'],
    restrictions: [],
    duration: '2-4 hours',
    physicalDemand: 'low'
  },

  // Nature Activities
  {
    id: 'backwater-cruise',
    name: 'Kerala Backwater Cruise',
    description: 'Peaceful houseboat journey through scenic backwaters.',
    riskLevel: 'low',
    suitableFor: ['mobility-impairment', 'arthritis', 'diabetes', 'heart-disease'],
    restrictions: ['epilepsy'],
    duration: '4-8 hours',
    physicalDemand: 'low'
  },
  {
    id: 'botanical-gardens',
    name: 'Botanical Garden Visits',
    description: 'Leisurely walks through well-maintained gardens with benches.',
    riskLevel: 'low',
    suitableFor: ['asthma', 'diabetes', 'arthritis', 'mobility-impairment'],
    restrictions: [],
    duration: '2-3 hours',
    physicalDemand: 'low'
  },
  {
    id: 'gentle-hiking',
    name: 'Gentle Nature Walks',
    description: 'Easy walking trails with rest areas and medical support.',
    riskLevel: 'low',
    suitableFor: ['diabetes', 'asthma'],
    restrictions: ['mobility-impairment', 'heart-disease'],
    duration: '1-3 hours',
    physicalDemand: 'medium'
  },
  {
    id: 'bird-watching',
    name: 'Bird Watching Tours',
    description: 'Peaceful bird watching in accessible locations with seating.',
    riskLevel: 'low',
    suitableFor: ['diabetes', 'heart-disease', 'mobility-impairment', 'asthma'],
    restrictions: [],
    duration: '2-4 hours',
    physicalDemand: 'low'
  },

  // Food & Culinary
  {
    id: 'cooking-classes',
    name: 'Healthy Indian Cooking Classes',
    description: 'Learn regional cuisine with dietary accommodations.',
    riskLevel: 'low',
    suitableFor: ['diabetes', 'food-allergies', 'heart-disease'],
    restrictions: [],
    duration: '2-4 hours',
    physicalDemand: 'low'
  },
  {
    id: 'spice-garden-tours',
    name: 'Spice Garden Tours',
    description: 'Educational tours of spice plantations with health benefits.',
    riskLevel: 'low',
    suitableFor: ['diabetes', 'arthritis', 'asthma'],
    restrictions: ['food-allergies'],
    duration: '2-3 hours',
    physicalDemand: 'low'
  },
  {
    id: 'tea-plantation-visit',
    name: 'Tea Plantation Visits',
    description: 'Scenic tours of tea estates with tasting sessions.',
    riskLevel: 'low',
    suitableFor: ['diabetes', 'heart-disease', 'asthma'],
    restrictions: [],
    duration: '3-4 hours',
    physicalDemand: 'low'
  },

  // Water Activities
  {
    id: 'therapeutic-swimming',
    name: 'Therapeutic Swimming',
    description: 'Swimming in monitored pools with lifeguards and medical support.',
    riskLevel: 'medium',
    suitableFor: ['arthritis', 'diabetes'],
    restrictions: ['epilepsy', 'heart-disease'],
    duration: '1-2 hours',
    physicalDemand: 'medium'
  },
  {
    id: 'boat-tours',
    name: 'Scenic Boat Tours',
    description: 'Comfortable boat rides with medical support available.',
    riskLevel: 'low',
    suitableFor: ['mobility-impairment', 'arthritis', 'diabetes'],
    restrictions: ['epilepsy'],
    duration: '2-5 hours',
    physicalDemand: 'low'
  },
  {
    id: 'beach-relaxation',
    name: 'Beach Relaxation',
    description: 'Peaceful beach time with accessible facilities and shade.',
    riskLevel: 'low',
    suitableFor: ['arthritis', 'diabetes', 'mobility-impairment'],
    restrictions: [],
    duration: '2-6 hours',
    physicalDemand: 'low'
  },

  // Adventure (Low Risk)
  {
    id: 'cable-car-rides',
    name: 'Cable Car & Ropeway Rides',
    description: 'Scenic mountain views with minimal physical effort.',
    riskLevel: 'low',
    suitableFor: ['mobility-impairment', 'arthritis', 'diabetes'],
    restrictions: ['heart-disease', 'epilepsy'],
    duration: '1-2 hours',
    physicalDemand: 'low'
  },
  {
    id: 'wildlife-safari',
    name: 'Wildlife Safari (Vehicle)',
    description: 'Comfortable vehicle-based wildlife viewing with medical kit.',
    riskLevel: 'low',
    suitableFor: ['mobility-impairment', 'diabetes', 'heart-disease'],
    restrictions: [],
    duration: '3-6 hours',
    physicalDemand: 'low'
  },

  // Therapeutic Activities
  {
    id: 'meditation-retreats',
    name: 'Meditation & Mindfulness Retreats',
    description: 'Stress-reducing meditation sessions in peaceful ashrams.',
    riskLevel: 'low',
    suitableFor: ['heart-disease', 'diabetes', 'epilepsy', 'asthma'],
    restrictions: [],
    duration: '1-8 hours',
    physicalDemand: 'low'
  },
  {
    id: 'physiotherapy-sessions',
    name: 'Physiotherapy & Rehabilitation',
    description: 'Professional physiotherapy sessions at wellness centers.',
    riskLevel: 'low',
    suitableFor: ['arthritis', 'mobility-impairment'],
    restrictions: [],
    duration: '1-2 hours',
    physicalDemand: 'medium'
  },
  {
    id: 'naturopathy-treatments',
    name: 'Naturopathy Treatments',
    description: 'Natural healing treatments using herbs and traditional methods.',
    riskLevel: 'low',
    suitableFor: ['diabetes', 'arthritis', 'asthma', 'heart-disease'],
    restrictions: ['food-allergies'],
    duration: '2-4 hours',
    physicalDemand: 'low'
  }
];