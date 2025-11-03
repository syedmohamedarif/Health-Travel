// Maps service with fallback functionality
export class MapsService {
  private static isGoogleMapsAvailable(): boolean {
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    return apiKey && apiKey !== 'your_google_maps_api_key_here';
  }

  static async getDirections(destination: string): Promise<string> {
    if (this.isGoogleMapsAvailable()) {
      // Return Google Maps URL with directions
      const encodedDestination = encodeURIComponent(destination);
      return `https://www.google.com/maps/dir/?api=1&destination=${encodedDestination}`;
    } else {
      // Fallback to generic maps search
      const encodedDestination = encodeURIComponent(destination);
      return `https://www.google.com/maps/search/${encodedDestination}`;
    }
  }

  static async getNearbyHospitals(location: string): Promise<any[]> {
    if (this.isGoogleMapsAvailable()) {
      // In a real implementation, this would use Google Places API
      console.log('Google Maps API available - would fetch real nearby hospitals');
    }
    
    // Fallback to mock data
    return [
      { name: 'City General Hospital', distance: '2.3 km', rating: 4.5 },
      { name: 'Emergency Medical Center', distance: '3.1 km', rating: 4.2 },
      { name: 'Regional Healthcare', distance: '4.7 km', rating: 4.8 }
    ];
  }
}