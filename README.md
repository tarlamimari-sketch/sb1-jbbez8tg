# Tarla Mimarisi v3.1 - Smart Agriculture Platform

## 🌾 Proje Genel Bakış

Tarla Mimarisi v3.1, Türk tarım sektörü için geliştirilmiş kapsamlı bir dijital tarım platformudur. AI, IoT, Web3 teknolojileri ile çiftçilere akıllı tarım çözümleri sunar.

## 📋 Context Engineering & Proje Sınırları

### MVP Phase 1 (İlk 4 Hafta)
- ✅ Kullanıcı kayıt/giriş sistemi
- ✅ Harita tabanlı alan kaydı
- ✅ IoT sensör dashboard'u 
- ✅ Temel AI sulama önerileri
- ✅ Responsive web arayüzü

### Phase 2 (4-8 Hafta)
- 🔄 Gelişmiş AI analitiği
- 🔄 Bitki hastalığı tespit sistemi
- 🔄 Blockchain entegrasyonu
- 🔄 Offline çözümler

### Phase 3 (8-12 Hafta)
- ⏳ Web3 sertifika sistemi
- ⏳ Drone entegrasyonu  
- ⏳ Topluluk özellikleri

## 🛠️ Teknoloji Stack

### Frontend
- **Framework**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Maps**: Leaflet.js + OpenStreetMap
- **Charts**: Chart.js + React-Chart.js-2
- **Icons**: Lucide React
- **State Management**: React Context + useReducer
- **PWA**: Vite PWA Plugin

### Backend & Database  
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Real-time**: Supabase Realtime
- **File Storage**: Supabase Storage
- **Edge Functions**: Supabase Edge Functions (Deno)

### AI & ML
- **Model Serving**: TensorFlow.js (client-side)
- **Image Processing**: OpenCV.js
- **NLP**: Transformers.js
- **Weather API**: OpenWeatherMap API
- **Satellite Data**: NASA/USGS API

### IoT & External APIs
- **IoT Protocol**: MQTT over WebSocket
- **Weather**: OpenWeatherMap
- **Maps**: OpenStreetMap + SRTM
- **Government APIs**: TARBİL, MGM

### Security
- **Authentication**: JWT + Supabase RLS
- **Encryption**: AES-256
- **CORS**: Configured
- **Rate Limiting**: Supabase built-in

## 🏗️ Proje Yapısı

```
src/
├── components/           # React bileşenleri
│   ├── common/          # Ortak bileşenler  
│   ├── dashboard/       # Dashboard bileşenleri
│   ├── maps/           # Harita bileşenleri
│   └── forms/          # Form bileşenleri
├── contexts/           # React Context'ler
├── hooks/             # Custom React hooks
├── services/          # API servisleri
├── utils/            # Yardımcı fonksiyonlar
├── types/            # TypeScript tipleri
└── styles/           # Stil dosyaları
```

## 📱 Özellik Kategorileri (330 Total)

### 🧠 AI & Analytics (30)
- CNN+LSTM ürün önerisi
- AI sulama tahmini  
- Hava riski erken uyarı
- NDVI bitki sağlığı analizi

### 📊 Veri Yönetimi (60)  
- Harita çizim modülü
- JSON veritabanı
- Admin panel sistemi
- Offline senkronizasyon

### 🦠 Bitki Sağlığı (30)
- Hastalık tanıma sistemi
- İlaç öneri motoru
- Organik mücadele veritabanı

### 📶 IoT & Sensörler (30)
- Nem/sıcaklık sensörleri
- Hyperspectral görüntüleme
- Drone entegrasyonu

### 💧 Sulama Sistemleri (30)
- Otomatik sulama hattı
- Hidrolik analiz
- Maliyet hesaplama

## 🚀 Kurulum & Çalıştırma

### Gereksinimler
- Node.js 18+
- npm veya yarn
- Modern web tarayıcı

### Kurulum
```bash
git clone [repository-url]
cd tarla-mimarisi
npm install
npm run dev
```

### Environment Variables
```env
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_OPENWEATHER_API_KEY=your-weather-api-key
```

## 👥 Takım Rolleri

### Product Owner Sorumlulukları
- Feature prioritization
- Stakeholder management  
- Business value definition

### Scrum Master Sorumlulukları  
- Sprint planning
- Daily standups
- Impediment removal

### Development Team
- Code implementation
- Testing & QA
- Technical documentation

## 📊 Sprint Planning

### Sprint 1 (Hafta 1-2) - Foundation
**Goal**: Temel altyapı ve kullanıcı sistemi

**User Stories**:
- Kullanıcı hesap oluşturabilir
- Kullanıcı giriş yapabilir  
- Kullanıcı harita üzerinde alan çizebilir
- Kullanıcı temel dashboard görür

**Definition of Done**:
- [ ] Unit testler yazılmış
- [ ] Code review tamamlanmış
- [ ] Documentation güncellenmiş
- [ ] Security audit yapılmış

### Sprint 2 (Hafta 3-4) - IoT Integration
**Goal**: Sensör entegrasyonu ve veri görselleştirme

**User Stories**:
- Kullanıcı IoT sensör bağlayabilir
- Kullanıcı nem verilerini görebilir
- Kullanıcı geçmiş verileri analiz edebilir

## 🧪 Test Stratejisi

### Unit Tests
- Jest + React Testing Library
- %80+ code coverage hedefi

### Integration Tests  
- Supabase API testleri
- E2E test scenarios

### Performance Tests
- Lighthouse scoring (90+)
- WebPageTest optimization

## 🔒 Güvenlik Önlemleri

### Data Protection
- KVKV/GDPR compliance
- AES-256 encryption
- Regular security audits

### Authentication
- JWT token management
- Session timeout (30 min)
- Multi-factor authentication

## 📈 Performans Metrikleri

### KPIs
- User engagement rate
- Feature adoption rate  
- System uptime (99.9%)
- API response time (<200ms)

## 🤝 Katkıda Bulunma

1. Fork the repository
2. Create feature branch
3. Write tests  
4. Submit pull request

## 📞 İletişim

- **Product Owner**: [email]
- **Scrum Master**: [email]  
- **Tech Lead**: [email]

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

---

**Versiyon**: 3.1.0  
**Son Güncelleme**: 2025-01-27  
**Durum**: Development Phase 1