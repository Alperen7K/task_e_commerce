# Base image
FROM node:20-alpine AS builder

# Çalışma dizini
WORKDIR /app

# Paket dosyalarını kopyala
COPY package*.json ./

# Bağımlılıkları yükle
RUN npm ci

# Kaynak kodları kopyala
COPY . .

# Projeyi build et
RUN npm run build

# Production image
FROM node:20-alpine

WORKDIR /app

# Production bağımlılıkları için package dosyalarını kopyala
COPY package*.json ./

# Sadece production bağımlılıklarını yükle
RUN npm ci --only=production

# Build edilen dosyaları kopyala
COPY --from=builder /app/dist ./dist

# Uploads klasörü için dizin oluştur (Statik dosyalar için)
RUN mkdir -p ./uploads

# Portu dışarı aç
EXPOSE 3000

# Uygulamayı başlat
CMD ["node", "dist/main"]

