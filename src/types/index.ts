// Tarla Mimarisi v3.1 - TypeScript Type Definitions

// Core Domain Types
export interface User {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  farmLocation?: GeoLocation;
  createdAt: Date;
  updatedAt: Date;
}

export interface Farm {
  id: string;
  userId: string;
  name: string;
  boundaries: GeoJSON.Polygon;
  areaHectares: number;
  soilType?: string;
  elevation?: number;
  createdAt: Date;
  status: 'active' | 'inactive' | 'archived';
}

export interface Crop {
  id: string;
  farmId: string;
  cropType: string;
  variety?: string;
  plantingDate: Date;
  expectedHarvestDate?: Date;
  irrigationSystem: 'drip' | 'sprinkler' | 'surface' | 'none';
  status: 'planted' | 'growing' | 'harvested' | 'failed';
  createdAt: Date;
}

// IoT and Sensor Types
export interface IoTSensor {
  id: string;
  farmId: string;
  deviceId: string;
  sensorType: 'soil_moisture' | 'temperature' | 'humidity' | 'ph' | 'ec' | 'light';
  location: GeoLocation;
  lastReading?: SensorReading;
  lastUpdated?: Date;
  isActive: boolean;
  batteryLevel?: number;
  metadata?: Record<string, any>;
}

export interface SensorReading {
  id: string;
  sensorId: string;
  value: number;
  unit: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}

export interface SensorAlert {
  id: string;
  sensorId: string;
  alertType: 'low_battery' | 'connection_lost' | 'threshold_exceeded' | 'malfunction';
  message: string;
  severity: 'info' | 'warning' | 'error' | 'critical';
  isResolved: boolean;
  createdAt: Date;
  resolvedAt?: Date;
}

// AI and Analytics Types
export interface IrrigationRecommendation {
  id: string;
  farmId: string;
  recommendationType: 'ai' | 'rule_based' | 'manual' | 'weather_based';
  shouldIrrigate: boolean;
  waterAmountLiters?: number;
  confidenceScore: number;
  reasoning: string[];
  factors: {
    soilMoisture?: number;
    temperature?: number;
    humidity?: number;
    weatherForecast?: WeatherForecast[];
    cropStage?: string;
    lastIrrigation?: Date;
  };
  createdAt: Date;
  appliedAt?: Date;
  effectiveness?: number; // User feedback 1-5
}

export interface CropHealthAnalysis {
  id: string;
  farmId: string;
  cropId: string;
  analysisType: 'image' | 'sensor' | 'visual_inspection';
  healthScore: number; // 0-100
  detectedIssues: {
    type: 'disease' | 'pest' | 'nutrient_deficiency' | 'water_stress' | 'normal';
    name: string;
    severity: number; // 0-100
    confidence: number; // 0-100
    recommendations: string[];
  }[];
  imageUrl?: string;
  createdAt: Date;
}

export interface WeatherForecast {
  date: Date;
  temperature: {
    min: number;
    max: number;
    current?: number;
  };
  humidity: number;
  precipitation: {
    probability: number;
    amount?: number;
  };
  windSpeed: number;
  windDirection?: number;
  pressure?: number;
  uvIndex?: number;
  conditions: string;
}

export interface WeatherAlert {
  id: string;
  location: GeoLocation;
  alertType: 'frost' | 'hail' | 'storm' | 'drought' | 'flood' | 'heat_wave';
  severity: 'watch' | 'advisory' | 'warning' | 'emergency';
  title: string;
  description: string;
  validFrom: Date;
  validTo: Date;
  affectedFarms?: string[]; // Farm IDs
}

// Geographic and Location Types
export interface GeoLocation {
  latitude: number;
  longitude: number;
  altitude?: number;
}

export interface GeoAddress {
  street?: string;
  city: string;
  district?: string;
  province: string;
  country: string;
  postalCode?: string;
}

// Irrigation System Types
export interface IrrigationSystem {
  id: string;
  farmId: string;
  systemType: 'drip' | 'sprinkler' | 'micro_sprinkler' | 'surface';
  layout: {
    mainLines: GeoJSON.LineString[];
    laterals: GeoJSON.LineString[];
    emitters: GeoLocation[];
  };
  specifications: {
    pipeSize?: number;
    emitterFlow?: number;
    spacing?: number;
    pressure?: number;
  };
  estimatedCost?: number;
  installationDate?: Date;
  lastMaintenance?: Date;
}

export interface IrrigationEvent {
  id: string;
  farmId: string;
  systemId?: string;
  startTime: Date;
  endTime?: Date;
  waterAmountLiters: number;
  source: 'manual' | 'scheduled' | 'ai_recommendation';
  notes?: string;
  cost?: number;
}

// Disease and Pest Management Types
export interface Disease {
  id: string;
  name: string;
  scientificName?: string;
  category: 'fungal' | 'bacterial' | 'viral' | 'parasitic';
  affectedCrops: string[];
  symptoms: string[];
  treatments: Treatment[];
  preventionMethods: string[];
  images?: string[];
}

export interface Pest {
  id: string;
  name: string;
  scientificName?: string;
  category: 'insect' | 'rodent' | 'bird' | 'weed' | 'other';
  affectedCrops: string[];
  damageSymptoms: string[];
  controlMethods: Treatment[];
  naturalPredators?: string[];
  images?: string[];
}

export interface Treatment {
  id: string;
  type: 'chemical' | 'biological' | 'cultural' | 'mechanical';
  name: string;
  activeIngredient?: string;
  dosage?: string;
  applicationMethod?: string;
  prehiInterval?: number; // days
  maxApplications?: number;
  cost?: number;
  effectiveness?: number; // 0-100
  sideEffects?: string[];
  approvalStatus: 'approved' | 'restricted' | 'banned';
}

// Financial and Cost Management Types
export interface CostEntry {
  id: string;
  farmId: string;
  category: 'seeds' | 'fertilizer' | 'pesticide' | 'irrigation' | 'labor' | 'fuel' | 'equipment' | 'other';
  description: string;
  amount: number;
  currency: string;
  date: Date;
  supplier?: string;
  receipt?: string; // URL or file reference
}

export interface FinancialReport {
  farmId: string;
  period: {
    start: Date;
    end: Date;
  };
  totalCosts: number;
  totalRevenue?: number;
  profitMargin?: number;
  costsByCategory: Record<string, number>;
  comparison?: {
    previousPeriod?: number;
    averageForRegion?: number;
  };
}

// User Interface Types
export interface UIPreferences {
  theme: 'light' | 'dark' | 'auto';
  language: 'tr' | 'en';
  units: {
    temperature: 'celsius' | 'fahrenheit';
    area: 'metric' | 'imperial';
    volume: 'liters' | 'gallons';
  };
  notifications: {
    email: boolean;
    sms: boolean;
    push: boolean;
    categories: string[];
  };
}

export interface Notification {
  id: string;
  userId: string;
  type: 'info' | 'warning' | 'error' | 'success';
  category: 'weather' | 'irrigation' | 'sensor' | 'system' | 'reminder';
  title: string;
  message: string;
  actionUrl?: string;
  isRead: boolean;
  createdAt: Date;
  expiresAt?: Date;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  errors?: string[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    hasMore: boolean;
  };
}

export interface PaginatedRequest {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  filters?: Record<string, any>;
}

// Context and State Management Types
export interface AppState {
  user: User | null;
  farms: Farm[];
  selectedFarm: Farm | null;
  sensors: IoTSensor[];
  notifications: Notification[];
  loading: boolean;
  error: string | null;
}

export type AppAction =
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_FARMS'; payload: Farm[] }
  | { type: 'SET_SELECTED_FARM'; payload: Farm | null }
  | { type: 'UPDATE_SENSORS'; payload: IoTSensor[] }
  | { type: 'ADD_NOTIFICATION'; payload: Notification }
  | { type: 'MARK_NOTIFICATION_READ'; payload: string }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null };

// Form Types
export interface FarmFormData {
  name: string;
  boundaries: GeoJSON.Polygon | null;
  soilType: string;
  elevation?: number;
  cropType?: string;
  plantingDate?: Date;
  irrigationSystem?: string;
}

export interface SensorFormData {
  deviceId: string;
  sensorType: string;
  location: GeoLocation;
  name?: string;
  description?: string;
}

export interface UserProfileFormData {
  fullName: string;
  phone?: string;
  farmLocation?: GeoLocation;
  preferences?: UIPreferences;
}

// Error Types
export interface AppError {
  code: string;
  message: string;
  details?: Record<string, any>;
  timestamp: Date;
}

// Utility Types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type CreateType<T> = Omit<T, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateType<T> = Partial<Omit<T, 'id' | 'createdAt'>>;

// External API Types
export interface OpenWeatherResponse {
  coord: { lon: number; lat: number };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  wind: {
    speed: number;
    deg?: number;
  };
  dt: number;
  name: string;
}

// Constants for type safety
export const SENSOR_TYPES = [
  'soil_moisture',
  'temperature', 
  'humidity',
  'ph',
  'ec',
  'light'
] as const;

export const IRRIGATION_SYSTEMS = [
  'drip',
  'sprinkler',
  'micro_sprinkler', 
  'surface'
] as const;

export const CROP_TYPES = [
  'wheat',
  'corn',
  'tomato',
  'cucumber',
  'pepper',
  'eggplant',
  'potato',
  'onion',
  'carrot',
  'apple',
  'grape',
  'citrus',
  'olive'
] as const;

export type SensorType = typeof SENSOR_TYPES[number];
export type IrrigationType = typeof IRRIGATION_SYSTEMS[number];
export type CropType = typeof CROP_TYPES[number];