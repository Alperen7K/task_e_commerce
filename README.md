# NestJS E-Ticaret API

Bu proje, mobil uygulamalar için geliştirilmiş, Dockerize edilmiş ve auto-seed özellikli bir E-Ticaret Backend API'sidir.

## 🚀 Kurulum ve Çalıştırma

Proje Docker altyapısı üzerine kurulmuştur. Tek komutla tüm sistemi ayağa kaldırabilirsiniz.

### Gereksinimler

- Docker & Docker Compose

### Çalıştırma

Proje kök dizininde terminali açın ve şu komutu çalıştırın:

```bash
docker-compose up --build
```

Bu komut:
1. MongoDB konteynerını başlatır.
2. API konteynerını build eder ve başlatır.
3. Uygulama ilk açıldığında veritabanı boşsa otomatik olarak örnek verileri (Admin, Kategori, Ürünler) ekler.

## 📚 Dokümantasyon (Swagger)

API ayağa kalktıktan sonra tarayıcınızdan şu adrese giderek tüm endpointleri görebilir ve test edebilirsiniz:

**URL:** `http://localhost:3000/api/docs`

## 🔑 Varsayılan Kullanıcılar (Auto-Seed)

Sistem otomatik olarak aşağıdaki kullanıcıları oluşturur:

- **Admin:** `admin@admin.com` / `123456`
- **Müşteri:** `customer@test.com` / `123456`

## 🛠 Teknoloji Yığını

- **Framework:** NestJS
- **DB:** MongoDB (Mongoose)
- **Auth:** JWT & Passport
- **Validation:** Class-Validator
- **Docs:** Swagger
- **Deploy:** Docker
