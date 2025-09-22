# Tarla Mimarisi v3.1 - Teknik Spesifikasyon

## 🏗️ Sistem Mimarisi

### High-Level Architecture
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React PWA     │    │   Supabase      │    │  External APIs  │
│   Frontend      │◄──►│   Backend       │◄──►│  Weather/Gov    │
│                 │    │                 │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   IndexedDB     │    │  PostgreSQL     │    │   IoT Devices   │
│   Local Cache   │    │   Database      │    │   MQTT/HTTP     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 📊 Database Schema (Supabase)

### Core Tables

#### users
```sql
CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  full_name text,
  phone text,
  farm_location jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
```

#### farms
```sql
CREATE TABLE farms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id),
  name text NOT NULL,
  boundaries geography(POLYGON),
  area_hectares decimal,
  soil_type text,
  elevation integer,
  created_at timestamptz DEFAULT now()
);
```

#### crops
```sql
CREATE TABLE crops (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  farm_id uuid REFERENCES farms(id),
  crop_type text NOT NULL,
  planting_date date,
  expected_harvest date,
  irrigation_system text,
  status text DEFAULT 'active',
  created_at timestamptz DEFAULT now()
);
```

#### iot_sensors
```sql
CREATE TABLE iot_sensors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  farm_id uuid REFERENCES farms(id),
  sensor_type text NOT NULL, -- 'soil_moisture', 'temperature', 'humidity'
  device_id text UNIQUE,
  location geography(POINT),
  last_reading jsonb,
  last_updated timestamptz,
  is_active boolean DEFAULT true
);
```

#### sensor_readings
```sql
CREATE TABLE sensor_readings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sensor_id uuid REFERENCES iot_sensors(id),
  value decimal NOT NULL,
  unit text NOT NULL,
  timestamp timestamptz DEFAULT now(),
  metadata jsonb
);
```

#### irrigation_recommendations
```sql
CREATE TABLE irrigation_recommendations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  farm_id uuid REFERENCES farms(id),
  recommendation_type text, -- 'ai', 'rule_based', 'manual'
  water_amount_liters integer,
  confidence_score decimal,
  reasoning text,
  created_at timestamptz DEFAULT now(),
  applied_at timestamptz
);
```

### Row Level Security (RLS)

```sql
-- Users can only see their own data
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);

-- Farms belong to users
ALTER TABLE farms ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own farms" ON farms
  FOR ALL USING (user_id = auth.uid());

-- Cascading permissions for related tables
ALTER TABLE crops ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage crops on own farms" ON crops
  FOR ALL USING (
    farm_id IN (
      SELECT id FROM farms WHERE user_id = auth.uid()
    )
  );
```

## 🔧 API Design

### REST Endpoints

```typescript
// Authentication
POST /auth/signup
POST /auth/login
POST /auth/logout
GET  /auth/user

// Farms Management
GET    /api/farms
POST   /api/farms
GET    /api/farms/:id
PUT    /api/farms/:id
DELETE /api/farms/:id

// IoT Integration
GET    /api/sensors
POST   /api/sensors
GET    /api/sensors/:id/readings
POST   /api/sensors/:id/readings

// AI Recommendations
POST   /api/irrigation/recommend
GET    /api/weather/:location
POST   /api/crop-health/analyze
```

### WebSocket Events (Realtime)

```typescript
// Supabase Realtime subscriptions
const subscription = supabase
  .channel('sensor-updates')
  .on('postgres_changes', {
    event: 'INSERT',
    schema: 'public',
    table: 'sensor_readings'
  }, (payload) => {
    // Handle real-time sensor data
  })
  .subscribe();
```

## 🧠 AI/ML Components

### 1. Irrigation Recommendation Engine

```typescript
interface IrrigationModel {
  inputs: {
    soilMoisture: number;
    temperature: number;
    humidity: number;
    cropType: string;
    growthStage: string;
    weatherForecast: WeatherData[];
  };
  output: {
    shouldIrrigate: boolean;
    waterAmount: number;
    confidence: number;
    reasoning: string[];
  };
}
```

### 2. Crop Health Analysis

```typescript
interface CropHealthModel {
  analyze(imageData: ImageData): Promise<{
    healthScore: number;
    diseases: DetectedDisease[];
    recommendations: string[];
  }>;
}
```

### 3. Weather Risk Assessment

```typescript
interface WeatherRiskModel {
  assessRisk(
    location: GeoLocation,
    forecast: WeatherForecast[]
  ): Promise<{
    riskLevel: 'low' | 'medium' | 'high';
    threats: WeatherThreat[];
    recommendations: string[];
  }>;
}
```

## 📱 Frontend Architecture

### Component Structure

```
src/components/
├── layout/
│   ├── Header.tsx
│   ├── Navigation.tsx
│   └── Footer.tsx
├── dashboard/
│   ├── DashboardOverview.tsx
│   ├── SensorCards.tsx
│   └── WeatherWidget.tsx
├── maps/
│   ├── FarmMap.tsx
│   ├── DrawingTools.tsx
│   └── LayerControls.tsx
├── forms/
│   ├── FarmForm.tsx
│   ├── CropForm.tsx
│   └── SensorForm.tsx
└── charts/
    ├── SensorChart.tsx
    ├── IrrigationChart.tsx
    └── WeatherChart.tsx
```

### State Management

```typescript
// Context for global state
interface AppState {
  user: User | null;
  farms: Farm[];
  selectedFarm: Farm | null;
  sensors: IoTSensor[];
  loading: boolean;
  error: string | null;
}

// Actions
type AppAction =
  | { type: 'SET_USER'; payload: User }
  | { type: 'SET_FARMS'; payload: Farm[] }
  | { type: 'SET_SELECTED_FARM'; payload: Farm }
  | { type: 'UPDATE_SENSOR_DATA'; payload: SensorReading[] };
```

### Custom Hooks

```typescript
// Sensor data hook
export const useSensorData = (farmId: string) => {
  const [data, setData] = useState<SensorReading[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const subscription = supabase
      .channel(`farm-${farmId}`)
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'sensor_readings',
        filter: `farm_id=eq.${farmId}`
      }, (payload) => {
        setData(prev => [...prev, payload.new as SensorReading]);
      })
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [farmId]);

  return { data, loading };
};
```

## 🌐 External API Integration

### Weather Service

```typescript
interface WeatherService {
  getCurrentWeather(lat: number, lon: number): Promise<CurrentWeather>;
  getForecast(lat: number, lon: number, days: number): Promise<WeatherForecast[]>;
  getHistoricalData(lat: number, lon: number, date: Date): Promise<HistoricalWeather>;
}

class OpenWeatherMapService implements WeatherService {
  private apiKey: string;
  private baseUrl = 'https://api.openweathermap.org/data/2.5';

  async getCurrentWeather(lat: number, lon: number): Promise<CurrentWeather> {
    const response = await fetch(
      `${this.baseUrl}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`
    );
    return response.json();
  }
}
```

### Government Data APIs (TARBİL, MGM)

```typescript
interface GovernmentDataService {
  getSoilData(parcelId: string): Promise<SoilData>;
  getWeatherData(stationId: string): Promise<WeatherStation>;
}
```

## 🔒 Security Implementation

### Authentication Flow

```typescript
// Supabase Auth with custom claims
const signUp = async (email: string, password: string, metadata: any) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: metadata
    }
  });
  
  if (error) throw error;
  return data;
};

// JWT verification middleware
const verifyAuth = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  // Supabase handles JWT verification automatically
  next();
};
```

### Data Encryption

```typescript
// Client-side encryption for sensitive data
import CryptoJS from 'crypto-js';

const encryptSensitiveData = (data: any, key: string): string => {
  return CryptoJS.AES.encrypt(JSON.stringify(data), key).toString();
};

const decryptSensitiveData = (encryptedData: string, key: string): any => {
  const decrypted = CryptoJS.AES.decrypt(encryptedData, key);
  return JSON.parse(decrypted.toString(CryptoJS.enc.Utf8));
};
```

## 📊 Monitoring & Analytics

### Performance Monitoring

```typescript
// Web Vitals tracking
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

const trackWebVitals = () => {
  getCLS(sendToAnalytics);
  getFID(sendToAnalytics);
  getFCP(sendToAnalytics);
  getLCP(sendToAnalytics);
  getTTFB(sendToAnalytics);
};

const sendToAnalytics = (metric: any) => {
  // Send to analytics service
  console.log(metric);
};
```

### Error Tracking

```typescript
// Global error boundary
class ErrorBoundary extends React.Component {
  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log error to service
    console.error('Application error:', error, errorInfo);
    
    // Send to monitoring service
    // (Sentry, LogRocket, etc.)
  }
}
```

## 🚀 Deployment Strategy

### Build Configuration

```typescript
// vite.config.ts
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}']
      },
      manifest: {
        name: 'Tarla Mimarisi',
        short_name: 'TarlaMim',
        description: 'Smart Agriculture Platform',
        theme_color: '#10B981',
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          {
            src: 'icon-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          }
        ]
      }
    })
  ],
  build: {
    target: 'es2020',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          maps: ['leaflet'],
          charts: ['chart.js']
        }
      }
    }
  }
});
```

### Environment Configuration

```bash
# Development
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_ENVIRONMENT=development

# Production
VITE_SUPABASE_URL=https://your-prod-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-prod-anon-key
VITE_ENVIRONMENT=production
```

## 📱 Progressive Web App (PWA)

### Service Worker Configuration

```typescript
// Custom service worker for offline functionality
self.addEventListener('fetch', (event) => {
  if (event.request.url.includes('/api/')) {
    event.respondWith(
      caches.match(event.request).then((response) => {
        return response || fetch(event.request).then((fetchResponse) => {
          const responseClone = fetchResponse.clone();
          caches.open('api-cache').then((cache) => {
            cache.put(event.request, responseClone);
          });
          return fetchResponse;
        });
      })
    );
  }
});
```

### Offline Data Sync

```typescript
// IndexedDB for offline storage
import { openDB, DBSchema } from 'idb';

interface OfflineDB extends DBSchema {
  'sensor-readings': {
    key: string;
    value: {
      id: string;
      sensorId: string;
      value: number;
      timestamp: Date;
      synced: boolean;
    };
  };
}

const dbPromise = openDB<OfflineDB>('offline-data', 1, {
  upgrade(db) {
    db.createObjectStore('sensor-readings', { keyPath: 'id' });
  }
});
```

## 🧪 Testing Strategy

### Unit Tests

```typescript
// Example component test
import { render, screen } from '@testing-library/react';
import { FarmCard } from '../components/FarmCard';

test('renders farm information correctly', () => {
  const mockFarm = {
    id: '1',
    name: 'Test Farm',
    area: 10.5,
    cropType: 'Wheat'
  };

  render(<FarmCard farm={mockFarm} />);
  
  expect(screen.getByText('Test Farm')).toBeInTheDocument();
  expect(screen.getByText('10.5 hectares')).toBeInTheDocument();
});
```

### Integration Tests

```typescript
// API integration test
describe('Farm API', () => {
  test('should create a new farm', async () => {
    const farmData = {
      name: 'New Farm',
      boundaries: mockGeoJson,
      area: 15.0
    };

    const response = await request(app)
      .post('/api/farms')
      .send(farmData)
      .expect(201);

    expect(response.body.name).toBe('New Farm');
  });
});
```

---

**Bu teknik spesifikasyon, Tarla Mimarisi v3.1 projesinin temel teknik altyapısını tanımlar. Proje gelişim sürecinde güncellenecektir.**