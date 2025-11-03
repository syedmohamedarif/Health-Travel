import { Restaurant } from '../types';

export const restaurants: Restaurant[] = [
  // Mumbai Restaurants
  {
    id: 'trishna-mumbai',
    name: 'Trishna',
    location: 'Mumbai, Maharashtra',
    cuisine: 'Coastal Indian',
    dietaryOptions: ['Gluten-free', 'Low-sodium', 'Diabetic-friendly'],
    healthRating: 9.2,
    accessibility: true,
    priceRange: '$$$',
    specialFeatures: ['Heart-healthy menu', 'Nutritionist consultation'],
    medicalSupport: false
  },
  {
    id: 'soam-mumbai',
    name: 'Soam',
    location: 'Mumbai, Maharashtra',
    cuisine: 'Gujarati Thali',
    dietaryOptions: ['Vegetarian', 'Vegan', 'Jain', 'Diabetic-friendly', 'Low-oil'],
    healthRating: 8.8,
    accessibility: true,
    priceRange: '$$',
    specialFeatures: ['Traditional healthy cooking', 'Organic ingredients'],
    medicalSupport: false
  },
  {
    id: 'ministry-of-crab-mumbai',
    name: 'Ministry of Crab',
    location: 'Mumbai, Maharashtra',
    cuisine: 'Seafood',
    dietaryOptions: ['Gluten-free', 'Low-carb', 'Keto-friendly'],
    healthRating: 8.5,
    accessibility: true,
    priceRange: '$$$',
    specialFeatures: ['Fresh seafood', 'Omega-3 rich menu'],
    medicalSupport: false
  },

  // Delhi Restaurants
  {
    id: 'indian-accent-delhi',
    name: 'Indian Accent',
    location: 'New Delhi',
    cuisine: 'Modern Indian',
    dietaryOptions: ['Gluten-free', 'Vegan', 'Low-sodium', 'Diabetic-friendly'],
    healthRating: 9.0,
    accessibility: true,
    priceRange: '$$$',
    specialFeatures: ['Healthy fusion cuisine', 'Allergen-free options'],
    medicalSupport: false
  },
  {
    id: 'saravana-bhavan-delhi',
    name: 'Saravana Bhavan',
    location: 'New Delhi',
    cuisine: 'South Indian Vegetarian',
    dietaryOptions: ['Vegetarian', 'Vegan', 'Gluten-free', 'Low-oil'],
    healthRating: 8.3,
    accessibility: true,
    priceRange: '$',
    specialFeatures: ['Traditional healthy recipes', 'Steamed options'],
    medicalSupport: false
  },
  {
    id: 'olive-bar-delhi',
    name: 'Olive Bar & Kitchen',
    location: 'New Delhi',
    cuisine: 'Mediterranean',
    dietaryOptions: ['Gluten-free', 'Vegan', 'Keto-friendly', 'Heart-healthy'],
    healthRating: 8.7,
    accessibility: true,
    priceRange: '$$$',
    specialFeatures: ['Mediterranean diet options', 'Organic produce'],
    medicalSupport: false
  },

  // Bangalore Restaurants
  {
    id: 'koshy-bangalore',
    name: 'Koshy\'s Restaurant',
    location: 'Bangalore, Karnataka',
    cuisine: 'Continental & Indian',
    dietaryOptions: ['Vegetarian', 'Diabetic-friendly', 'Low-sodium'],
    healthRating: 8.0,
    accessibility: true,
    priceRange: '$$',
    specialFeatures: ['Heritage restaurant', 'Healthy breakfast options'],
    medicalSupport: false
  },
  {
    id: 'rim-naam-bangalore',
    name: 'Rim Naam',
    location: 'Bangalore, Karnataka',
    cuisine: 'Thai',
    dietaryOptions: ['Gluten-free', 'Vegan', 'Low-oil', 'Diabetic-friendly'],
    healthRating: 8.9,
    accessibility: true,
    priceRange: '$$$',
    specialFeatures: ['Authentic Thai herbs', 'Healthy cooking methods'],
    medicalSupport: false
  },
  {
    id: 'mavalli-tiffin-bangalore',
    name: 'Mavalli Tiffin Rooms (MTR)',
    location: 'Bangalore, Karnataka',
    cuisine: 'South Indian',
    dietaryOptions: ['Vegetarian', 'Gluten-free', 'Low-oil', 'Traditional'],
    healthRating: 8.5,
    accessibility: true,
    priceRange: '$',
    specialFeatures: ['Century-old recipes', 'Fermented foods'],
    medicalSupport: false
  },

  // Chennai Restaurants
  {
    id: 'dakshin-chennai',
    name: 'Dakshin',
    location: 'Chennai, Tamil Nadu',
    cuisine: 'South Indian',
    dietaryOptions: ['Vegetarian', 'Vegan', 'Gluten-free', 'Diabetic-friendly'],
    healthRating: 9.1,
    accessibility: true,
    priceRange: '$$$',
    specialFeatures: ['Authentic regional cuisine', 'Nutritionist-approved menu'],
    medicalSupport: true
  },
  {
    id: 'annalakshmi-chennai',
    name: 'Annalakshmi Restaurant',
    location: 'Chennai, Tamil Nadu',
    cuisine: 'Vegetarian Indian',
    dietaryOptions: ['Vegetarian', 'Vegan', 'Jain', 'Low-oil'],
    healthRating: 8.4,
    accessibility: true,
    priceRange: '$$',
    specialFeatures: ['Sattvic cooking', 'Donation-based pricing'],
    medicalSupport: false
  },

  // Kerala Restaurants
  {
    id: 'dhe-puttu-kochi',
    name: 'Dhe Puttu',
    location: 'Kochi, Kerala',
    cuisine: 'Kerala Traditional',
    dietaryOptions: ['Gluten-free', 'Diabetic-friendly', 'Low-oil'],
    healthRating: 8.6,
    accessibility: true,
    priceRange: '$$',
    specialFeatures: ['Steamed rice dishes', 'Coconut-based healthy cooking'],
    medicalSupport: false
  },
  {
    id: 'kayees-kochi',
    name: 'Kayees Rahmathulla Cafe',
    location: 'Kochi, Kerala',
    cuisine: 'Malabar',
    dietaryOptions: ['Halal', 'Low-spice', 'Diabetic-friendly'],
    healthRating: 8.2,
    accessibility: true,
    priceRange: '$',
    specialFeatures: ['Traditional Malabar cuisine', 'Spice-controlled cooking'],
    medicalSupport: false
  },

  // Goa Restaurants
  {
    id: 'fishermans-wharf-goa',
    name: 'Fisherman\'s Wharf',
    location: 'Goa',
    cuisine: 'Goan & Continental',
    dietaryOptions: ['Gluten-free', 'Seafood', 'Low-sodium'],
    healthRating: 8.3,
    accessibility: true,
    priceRange: '$$',
    specialFeatures: ['Fresh seafood', 'Riverside dining'],
    medicalSupport: false
  },
  {
    id: 'gunpowder-goa',
    name: 'Gunpowder',
    location: 'Goa',
    cuisine: 'South Indian',
    dietaryOptions: ['Vegetarian', 'Vegan', 'Gluten-free'],
    healthRating: 8.7,
    accessibility: true,
    priceRange: '$$',
    specialFeatures: ['Organic ingredients', 'Traditional recipes'],
    medicalSupport: false
  },

  // Rajasthan Restaurants
  {
    id: 'chokhi-dhani-jaipur',
    name: 'Chokhi Dhani',
    location: 'Jaipur, Rajasthan',
    cuisine: 'Rajasthani',
    dietaryOptions: ['Vegetarian', 'Vegan', 'Jain', 'Diabetic-friendly'],
    healthRating: 8.1,
    accessibility: true,
    priceRange: '$$',
    specialFeatures: ['Cultural dining experience', 'Traditional healthy recipes'],
    medicalSupport: false
  },
  {
    id: 'ambrai-udaipur',
    name: 'Ambrai Restaurant',
    location: 'Udaipur, Rajasthan',
    cuisine: 'Rajasthani & Continental',
    dietaryOptions: ['Vegetarian', 'Gluten-free', 'Low-oil'],
    healthRating: 8.8,
    accessibility: true,
    priceRange: '$$$',
    specialFeatures: ['Lake view dining', 'Royal healthy cuisine'],
    medicalSupport: false
  },

  // Hyderabad Restaurants
  {
    id: 'paradise-hyderabad',
    name: 'Paradise Restaurant',
    location: 'Hyderabad, Telangana',
    cuisine: 'Hyderabadi',
    dietaryOptions: ['Halal', 'Low-oil', 'Diabetic-friendly'],
    healthRating: 8.0,
    accessibility: true,
    priceRange: '$$',
    specialFeatures: ['Famous biryani', 'Controlled portion sizes'],
    medicalSupport: false
  },
  {
    id: 'ohri-hyderabad',
    name: 'Ohri\'s Jiva Imperia',
    location: 'Hyderabad, Telangana',
    cuisine: 'Multi-cuisine',
    dietaryOptions: ['Vegetarian', 'Vegan', 'Jain', 'Gluten-free'],
    healthRating: 8.5,
    accessibility: true,
    priceRange: '$$$',
    specialFeatures: ['Health-conscious menu', 'Nutritional information provided'],
    medicalSupport: true
  },

  // Pune Restaurants
  {
    id: 'shabree-pune',
    name: 'Shabree Restaurant',
    location: 'Pune, Maharashtra',
    cuisine: 'Maharashtrian',
    dietaryOptions: ['Vegetarian', 'Vegan', 'Traditional', 'Low-oil'],
    healthRating: 8.4,
    accessibility: true,
    priceRange: '$$',
    specialFeatures: ['Authentic Maharashtrian thali', 'Healthy traditional cooking'],
    medicalSupport: false
  },

  // Hill Station Restaurants
  {
    id: 'johnson-cafe-manali',
    name: 'Johnson Cafe',
    location: 'Manali, Himachal Pradesh',
    cuisine: 'Continental & Indian',
    dietaryOptions: ['Vegetarian', 'Vegan', 'Gluten-free'],
    healthRating: 7.8,
    accessibility: false,
    priceRange: '$$',
    specialFeatures: ['Mountain view', 'Organic ingredients'],
    medicalSupport: false
  },
  {
    id: 'chotiwala-rishikesh',
    name: 'Chotiwala Restaurant',
    location: 'Rishikesh, Uttarakhand',
    cuisine: 'North Indian Vegetarian',
    dietaryOptions: ['Vegetarian', 'Vegan', 'Sattvic', 'Ayurvedic'],
    healthRating: 8.2,
    accessibility: true,
    priceRange: '$',
    specialFeatures: ['Sattvic food', 'Yoga-friendly menu'],
    medicalSupport: false
  }
];