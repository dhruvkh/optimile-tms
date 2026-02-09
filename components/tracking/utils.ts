
import { VehicleTrackingState, GeoPosition, SourceHealth, TrackingSourceType } from './types';

// --- Kalman Filter Simulation ---
export class GPSSmoothing {
  private lastEstimate: number | null = null;
  private P = 1.0; // Estimation error
  private Q = 0.00001; // Process noise
  private R = 0.001; // Measurement noise
  private K = 0.0; // Kalman gain

  filter(measurement: number): number {
    if (this.lastEstimate === null) {
      this.lastEstimate = measurement;
      return measurement;
    }
    
    // Prediction
    const prediction = this.lastEstimate;
    this.P = this.P + this.Q;
    
    // Update
    this.K = this.P / (this.P + this.R);
    const estimate = prediction + this.K * (measurement - prediction);
    this.P = (1 - this.K) * this.P;
    
    this.lastEstimate = estimate;
    return estimate;
  }
}

// --- Priority Logic ---
export const determineActiveSource = (sources: { GPS: SourceHealth, App: SourceHealth, SIM: SourceHealth }): { source: TrackingSourceType | null, reason: string } => {
  // Priority 1: GPS Device
  if (sources.GPS.enabled && sources.GPS.status === 'Active') {
    return { source: 'GPS', reason: 'Primary device active' };
  }

  // Priority 2: App
  if (sources.App.enabled && sources.App.status === 'Active') {
    return { source: 'App', reason: 'GPS inactive, using Driver App' };
  }

  // Priority 3: SIM (Requires Consent)
  if (sources.SIM.enabled && sources.SIM.status === 'Active' && sources.SIM.consentGiven) {
    return { source: 'SIM', reason: 'Fallback to SIM triangulation' };
  }

  return { source: null, reason: 'No active tracking sources' };
};

// --- Mock Data Generator ---
export const generateMockTrackingState = (): VehicleTrackingState => {
  const now = new Date();
  
  // Base location (Mumbai coordinates)
  const baseLat = 19.0760;
  const baseLng = 72.8777;

  // Generate a history path
  const history: GeoPosition[] = Array.from({ length: 20 }).map((_, i) => ({
    latitude: baseLat + (i * 0.001) + (Math.random() * 0.0002),
    longitude: baseLng + (i * 0.001) + (Math.random() * 0.0002),
    accuracy: 10,
    speed: 40 + Math.random() * 10,
    heading: 45,
    timestamp: new Date(now.getTime() - (20 - i) * 30000).toISOString(),
    source: 'GPS',
    confidence: 95,
    isSmoothed: true
  }));

  return {
    vehicleId: 'VEH-1001',
    plateNumber: 'MH-01-AB-1234',
    activeSource: 'GPS',
    currentPosition: history[history.length - 1],
    sources: {
      GPS: {
        id: 'GPS',
        name: 'Telematics Unit',
        enabled: true,
        status: 'Active',
        lastPing: 'Just now',
        batteryLevel: 85,
        signalStrength: 4,
        accuracy: 5
      },
      App: {
        id: 'App',
        name: 'Driver App',
        enabled: true,
        status: 'Active',
        lastPing: '2 mins ago',
        batteryLevel: 62,
        accuracy: 15,
        message: 'Running in background'
      },
      SIM: {
        id: 'SIM',
        name: 'SIM Triangulation',
        enabled: true,
        status: 'Active',
        lastPing: '5 mins ago',
        accuracy: 500,
        consentGiven: true,
        consentExpiry: new Date(now.getTime() + 80 * 24 * 60 * 60 * 1000).toISOString() // 80 days left
      }
    },
    dataQuality: {
      score: 92,
      anomaliesDetected: 0,
      smoothingApplied: true
    },
    history,
    fallbackEvents: [
      {
        time: new Date(now.getTime() - 3600000).toISOString(),
        from: 'GPS',
        to: 'App',
        reason: 'GPS Signal Lost (Tunnel)'
      },
      {
        time: new Date(now.getTime() - 3000000).toISOString(),
        from: 'App',
        to: 'GPS',
        reason: 'GPS Signal Restored'
      }
    ]
  };
};
