# Backend Geliştirme Promptu: NestJS E-Ticaret API (Dockerize & Auto-Seed)

Bu prompt, mobil uygulama geliştiricisine **tek komutla çalıştırılabilir**, içinde hazır veriler bulunan, NestJS ve MongoDB tabanlı tam özellikli bir E-Ticaret API'si sağlama gereksinimlerini içerir.

## 1. 🎯 Proje Amacı

Mobil uygulama (iOS/Android) geliştiricisine; kurulum derdi olmayan (Dockerize), ayağa kalktığında içi dolu gelen (Auto-Seed), dokümante edilmiş bir backend sunmaktır.

## 2. 💻 Teknoloji Yığını

- **Çerçeve:** NestJS (TypeScript)
- **Veritabanı:** MongoDB (Mongoose)
- **Containerization:** Docker & Docker Compose
- **Validasyon:** `class-validator` & `class-transformer`
- **Kimlik Doğrulama:** JWT (Passport)
- **Dokümantasyon:** Swagger (OpenAPI)

## 3. 🔑 Veritabanı Modelleri (Şemalar)

- **Users:** `email`, `password`, `role` (admin/customer), `isActive`
- **ProductCategories:** `name`, `slug`, `image`, `parentCategory`
- **Products:** `name`, `slug`, `description`, `price`, `stock`, `category`, `images` (array), `isRecommended`, `isActive`
- **Carts:** `user`, `items` [{ product, quantity }], `totalPrice`
- **Orders:** `user`, `items` (snapshot), `totalAmount`, `status`, `shippingAddress`, `createdAt`

## 4. ⚙️ Geliştirme ve İş Mantığı Gereksinimleri

### A. Docker ve Ortam Kurulumu (Kritik)

Proje kök dizininde bir `docker-compose.yml` dosyası bulunmalıdır. Bu dosya şu servisleri içermelidir:

1.  **MongoDB Service:**
    - Resmi `mongo` imajını kullanmalı.
    - Verilerin kaybolmaması için bir volume (`mongo_data`) tanımlanmalı.
2.  **API (NestJS) Service:**
    - Uygulamanın Dockerfile'ı ile build edilmeli.
    - `depends_on` ile MongoDB'nin önce kalkmasını beklemeli.
    - Ortam değişkeni olarak MongoDB URI, container ismini kullanmalı (örn: `mongodb://mongo_db_container:27017/ecommerce`).

### B. Otomatik Veri Başlatma (Auto-Seeding)

Uygulama, mobil geliştirici tarafından ilk kez çalıştırıldığında boş gelmemelidir.

- **Seed Logic:** `onApplicationBootstrap` veya `onModuleInit` yaşam döngüsünde çalışan bir **Seed Service** yazılmalı.
- **Kontrol:** Servis, veritabanını kontrol etmeli; eğer `Users` veya `Products` koleksiyonları boşsa seed işlemi başlamalıdır (Idempotent yapı).
- **Seed İçeriği:**
  - 1 Admin Kullanıcısı (email: `admin@admin.com`, şifre: `123456`)
  - 1 Test Müşterisi
  - 3-4 Farklı Kategori (Elektronik, Giyim vb.)
  - En az 10 adet, görselleri ve açıklamaları dolu Ürün.

### C. İş Kuralları ve Validasyon

- **Stok Kontrolü:** Sipariş oluşturulurken stok yetersizse işlem reddedilmeli, başarılıysa stok düşülmelidir.
- **DTO Kullanımı:** Tüm giriş verileri (Body/Query) kesinlikle valide edilmelidir.
- **Global Exception Filter:** Hatalar standart bir JSON formatında dönmelidir.

### D. Statik Dosyalar

- Docker içinde `/uploads` klasörü volume olarak tanımlanmalı veya kalıcı hale getirilmelidir ki container yeniden başladığında resimler kaybolmasın.

## 5. 🔎 API Özellikleri

- **Keşif:** Ürün arama, kategoriye göre filtreleme, fiyata göre sıralama.
- **Sepet/Sipariş:** Sepete ekleme, miktar güncelleme, checkout (siparişe dönüştürme) akışları.

## 6. 📝 Teslim Edilecekler

1.  Kaynak kodlar.
2.  `Dockerfile` ve `docker-compose.yml`.
3.  `.env.example` dosyası.
4.  `README.md`: Projenin nasıl çalıştırılacağını (`docker-compose up --build`) anlatan kısa bir rehber.

## 7. 🚀 Geliştirme İlerlemesi (Roadmap)

- [x] **Hazırlık**: Proje gereksinimlerinin analizi ve dosya yapısının düzenlenmesi.
- [x] **Proje Kurulumu**: NestJS projesinin oluşturulması (`nest new`).
- [x] **Docker Altyapısı**: `Dockerfile` ve `docker-compose.yml` hazırlanması.
- [x] **Veritabanı Bağlantısı**: Mongoose modülü ve .env yapılandırması.
- [x] **Kimlik Doğrulama (Auth)**: JWT, Login/Register, Guard yapıları.
- [x] **Kullanıcı Modülü**: User şeması ve servisleri.
- [x] **Kategori & Ürün Modülü**: Şemalar, CRUD işlemleri.
- [x] **Sepet & Sipariş Modülü**: Sepet mantığı ve Sipariş oluşturma.
- [x] **Auto-Seed**: Otomatik veri doldurma servisi.
- [x] **Dokümantasyon**: Swagger (OpenAPI) entegrasyonu.
- [x] **Test & Teslim**: Son kontroller ve README güncellemesi.
