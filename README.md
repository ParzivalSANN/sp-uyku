# sp-uyku

<p align="center">
  <img src="docs/logo.svg" alt="sp-uyku logo" width="120">
</p>

<p align="center">
  <strong>Pediatrik Uyku Analizi Platformu</strong><br>
  AI destekli çocuk uyku değerlendirmesi ve uzman raporlama sistemi
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-14-blue?logo=next.js" alt="Next.js 14">
  <img src="https://img.shields.io/badge/NestJS-10-red?logo=nestjs" alt="NestJS 10">
  <img src="https://img.shields.io/badge/PostgreSQL-15-blue?logo=postgresql" alt="PostgreSQL 15">
  <img src="https://img.shields.io/badge/Redis-7-red?logo=redis" alt="Redis 7">
  <img src="https://img.shields.io/badge/TypeScript-5.4-blue?logo=typescript" alt="TypeScript 5.4">
</p>

---

## İçindekiler

- [Özellikler](#özellikler)
- [Ekran Görüntüleri](#ekran-görüntüleri)
- [Mimari](#mimari)
- [Hızlı Başlangıç](#hızlı-başlangıç)
- [Ortam Değişkenleri](#ortam-değişkenleri)
- [API Endpoints](#api-endpoints)
- [Veritabanı Şeması](#veritabanı-şeması)
- [Geliştirme](#geliştirme)
- [Lisans](#lisans)

---

## Özellikler

- **Ebeveyn Paneli**
  - Çocuk profili ekleme, düzenleme ve silme
  - Yaş bazlı uyku analizi başlatma (Mini Anket / Kapsamlı Analiz)
  - AI destekli rapor görüntüleme ve paylaşma

- **AI Asistan (Mascot Chat)**
  - Sağ alt köşede yüzen chat paneli
  - Uyku ipuçları, analiz başlatma, rapor sorgulama
  - Uzman desteği talebi (escalation)
  - Hızlı aksiyon butonları

- **Form Motoru**
  - Dinamik soru bankası (tekli/çoklu seçim, skala, metin, sayı)
  - Yaş varyantlarına göre form şablonları
  - Taslak kaydetme ve gönderme
  - Otomatik snapshot & hash doğrulama

- **Admin Panel**
  - Soru bankası yönetimi
  - Form şablonu versiyonlama

- **AI Analiz Katmanı**
  - AI sınır kontrolü (AI Boundary Gate)
  - Rapor üretimi ve versiyonlama
  - Audit trail & olay loglama

---

## Ekran Görüntüleri

> Aşağıdaki ekran görüntüleri uygulamanın son halinden alınmıştır. `docs/screenshots/` klasörüne kendi ekran görüntülerinizi ekleyip path'leri güncelleyebilirsiniz.

### Login & Kayıt
<p align="center">
  <img src="docs/screenshots/login.png" alt="Login Ekranı" width="800">
</p>

### Dashboard
<p align="center">
  <img src="docs/screenshots/dashboard.png" alt="Dashboard" width="800">
</p>

### Çocuk Profilleri
<p align="center">
  <img src="docs/screenshots/children.png" alt="Çocuk Profilleri" width="800">
</p>

### Yeni Analiz Başlatma
<p align="center">
  <img src="docs/screenshots/new-analysis.png" alt="Yeni Analiz" width="800">
</p>

### Dinamik Form Doldurma
<p align="center">
  <img src="docs/screenshots/form.png" alt="Form Doldurma" width="800">
</p>

### AI Asistan (Chat)
<p align="center">
  <img src="docs/screenshots/mascot-chat.png" alt="AI Asistan" width="400">
</p>

### Rapor Görüntüleme
<p align="center">
  <img src="docs/screenshots/report.png" alt="Rapor" width="800">
</p>

### Admin Panel
<p align="center">
  <img src="docs/screenshots/admin.png" alt="Admin Panel" width="800">
</p>

---

## Mimari

```
sp-uyku/
├── apps/
│   ├── api/                 # NestJS monolith backend
│   │   ├── src/
│   │   │   ├── identity/         # JWT auth, register, login
│   │   │   ├── form-engine/      # Soru bankası, form şablonları, oturumlar
│   │   │   ├── service-record/   # Çocuk profili, servis kayıtları
│   │   │   ├── case/             # Vaka yönetimi, uzman atama
│   │   │   ├── ai-layer/         # AI sınır kontrolü, ön değerlendirme
│   │   │   ├── report/           # Rapor üretimi & versiyonlama
│   │   │   ├── mascot/           # AI asistan endpoint'i
│   │   │   ├── audit/            # Audit trail loglama
│   │   │   ├── notification/     # Bildirim olayları
│   │   │   └── shared/           # Prisma, Redis, pg-boss, state machine
│   │   └── prisma/
│   │       └── schema.prisma     # Veritabanı şeması
│   └── web/               # Next.js 14 frontend
│       └── src/
│           ├── app/              # App Router sayfaları
│           ├── components/       # shadcn/ui + özel komponentler
│           ├── context/          # AuthContext (JWT, route guard)
│           └── lib/              # API client, utils
├── packages/
│   └── shared-types/      # Zod şemalar (auth, form)
└── docker-compose.yml     # PostgreSQL + Redis
```

---

## Hızlı Başlangıç

### Gereksinimler

- Node.js 20+
- Docker Desktop
- npm

### 1. Repo'yu Klonlayın

```bash
git clone https://github.com/ParzivalSANN/sp-uyku.git
cd sp-uyku
```

### 2. Bağımlılıkları Yükleyin

```bash
npm install
```

### 3. Ortam Dosyalarını Oluşturun

```bash
cp apps/api/.env.example apps/api/.env
```

`apps/api/.env` içeriği:

```env
DATABASE_URL=postgresql://spuyku:spuyku_pass@localhost:5432/spuyku?schema=public
REDIS_URL=redis://localhost:6379
JWT_SECRET=dev-secret-change-me
JWT_REFRESH_SECRET=dev-refresh-change-me
WEB_ORIGIN=http://localhost:3000
PORT=3002
```

### 4. Veritabanını Başlatın

```bash
docker compose up -d db redis
```

### 5. Prisma Migration & Seed

```bash
cd apps/api
npx prisma migrate dev --name init
npx ts-node prisma/seed-user.ts
```

### 6. Sunucuları Başlatın

```bash
# Terminal 1 — API (port 3002)
cd apps/api
npm run start:dev

# Terminal 2 — Web (port 3000/3001)
cd apps/web
npm run dev
```

### 7. Tarayıcıda Açın

- **Web Uygulaması:** http://localhost:3000
- **Test Kullanıcısı:** `deneme@spuyku.com` / `deneme123`

---

## Ortam Değişkenleri

### `apps/api/.env`

| Değişken | Açıklama | Örnek |
|---|---|---|
| `DATABASE_URL` | PostgreSQL bağlantı URL'si | `postgresql://spuyku:spuyku_pass@localhost:5432/spuyku?schema=public` |
| `REDIS_URL` | Redis bağlantı URL'si | `redis://localhost:6379` |
| `JWT_SECRET` | Access token imza anahtarı | `dev-secret-change-me` |
| `JWT_REFRESH_SECRET` | Refresh token imza anahtarı | `dev-refresh-change-me` |
| `WEB_ORIGIN` | CORS için web origin | `http://localhost:3000` |
| `PORT` | API sunucu portu | `3002` |

### `apps/web/.env` (opsiyonel)

| Değişken | Açıklama | Örnek |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | API base URL (rewrite bypass için) | `http://localhost:3002` |

---

## API Endpoints

### Kimlik Doğrulama (`/identity`)

| Method | Endpoint | Açıklama |
|---|---|---|
| `POST` | `/identity/register` | Yeni kullanıcı kaydı |
| `POST` | `/identity/login` | Giriş, JWT token döner |
| `GET`  | `/identity/me` | Mevcut kullanıcı bilgisi |
| `POST` | `/identity/otp/request` | Magic link / OTP talebi |
| `POST` | `/identity/otp/verify` | OTP doğrulama |

### Form Motoru (`/form-engine`)

| Method | Endpoint | Açıklama |
|---|---|---|
| `GET`  | `/form-engine/questions` | Soru bankası listesi |
| `POST` | `/form-engine/questions` | Yeni soru ekle (admin) |
| `GET`  | `/form-engine/templates` | Form şablonları |
| `POST` | `/form-engine/templates` | Yeni şablon oluştur |
| `POST` | `/form-engine/templates/:id/publish` | Şablon yayınla |
| `PATCH`| `/form-engine/sessions/:id/draft` | Taslak kaydet |
| `POST` | `/form-engine/sessions/:id/submit` | Form gönder |

### Servis Kayıtları (`/service-records`)

| Method | Endpoint | Açıklama |
|---|---|---|
| `GET`  | `/service-records` | Tüm kayıtlar |
| `POST` | `/service-records` | Yeni servis kaydı oluştur |

### Asistan (`/mascot`)

| Method | Endpoint | Açıklama |
|---|---|---|
| `POST` | `/mascot/chat` | AI asistan mesajı |

### Raporlar (`/reports`)

| Method | Endpoint | Açıklama |
|---|---|---|
| `GET`  | `/reports/:id` | Rapor detayı |

---

## Veritabanı Şeması

### Ana Modeller

- **UserAccount** — Kullanıcı (ebeveyn), roller, KVKK onayları
- **ChildProfile** — Çocuk profili (isim, doğum tarihi, notlar)
- **ServiceRecord** — Servis kaydı (mini_survey / comprehensive_analysis)
- **FormTemplate / FormVersion** — Form şablonları ve versiyonları
- **FormSession / FormSubmissionSnapshot** — Form oturumları ve gönderim snapshot'ları
- **Case** — Vaka kaydı, uzman atama, AI çalıştırma
- **AIRun** — AI model çalıştırma logları
- **Report** — AI üretimi raporlar
- **AuditTrail** — Denetim izi
- **NotificationEvent** — Bildirim olayları

Detaylı Prisma şeması için: [`apps/api/prisma/schema.prisma`](apps/api/prisma/schema.prisma)

---

## Geliştirme

### Web Build

```bash
cd apps/web
npm run build
```

### API Type-Check

```bash
cd apps/api
npx tsc --noEmit
```

### Lint

```bash
npm run lint --workspaces
```

### Test

```bash
npm run test --workspaces
```

---

## Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'feat: amazing feature'`)
4. Branch push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

---

## Ekran Görüntüsü Ekleme Rehberi

Kendi ekran görüntülerinizi eklemek için:

1. `docs/screenshots/` klasörünü oluşturun
2. Ekran görüntülerini PNG formatında kaydedin:
   - `login.png`
   - `dashboard.png`
   - `children.png`
   - `new-analysis.png`
   - `form.png`
   - `mascot-chat.png`
   - `report.png`
   - `admin.png`
3. README'deki `<img src="...">` path'lerini güncelleyin

---

## Lisans

Bu proje [MIT](LICENSE) lisansı altında lisanslanmıştır.

---

<p align="center">
  <sub>Built with ❤️ for better sleep.</sub>
</p>
