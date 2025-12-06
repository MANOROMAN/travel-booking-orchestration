# ✈️ Seyahat Rezervasyon API Orkestrasyonu (Travel Booking System)

![NestJS](https://img.shields.io/badge/nestjs-%23E0234E.svg?style=for-the-badge&logo=nestjs&logoColor=white)
![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)

Bu proje, Dağıtık Sistemlerde **API Orkestrasyonu**, **Korelasyon Takibi (Tracing)** ve **Devre Kesici (Circuit Breaker)** desenlerinin nasıl uygulandığını göstermek amacıyla geliştirilmiş bir simülasyonudur.

## 🎯 Projenin Amacı

Mikroservis mimarisinde karşılaşılan yaygın sorunlara (Zincirleme Hata, İzlenebilirlik Kaybı) çözüm üretmek ve aşağıdaki desenleri uygulamalı olarak göstermek:

1.  **API Orchestration:** Merkezi bir servisin (`Trip Orchestrator`), Uçuş, Otel ve Araç servislerini paralel olarak yönetmesi.
2.  **Composite Endpoint:** İstemcinin (Client) tek bir istekle (`GET /trips/:id`), farklı servislerden toplanan (aggregated) tüm tatil verisine ulaşması.
3.  **Circuit Breaker (Resilience):** Servislerden biri (örn. Araba Kiralama) çöktüğünde sistemin tamamen durmasını engelleyip, kısmi yanıt dönerek hayatta kalması.
4.  **Distributed Tracing:** Her isteğe atanan `X-Correlation-ID` ile logların uçtan uca takibi.

---

## 🏗️ Mimari Yapı

Proje 5 ana bileşenden oluşur:

*   **Client (Frontend):** HTML/TailwindCSS ile geliştirilmiş, kullanıcı arayüzü.
*   **Trip Orchestrator (Gateway):** Ana yönetici servis. İstekleri dağıtır ve sonuçları birleştirir.
*   **Flight Service:** Uçuş bilgilerini sağlayan mikroservis (Port: 3001).
*   **Hotel Service:** Otel bilgilerini sağlayan mikroservis (Port: 3002).
*   **Car Service:** Araç kiralama bilgilerini sağlayan mikroservis (Port: 3004).
*   **Payment Service:** Ödeme işlemlerini simüle eden servis (Port: 3003).

---

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler
*   Node.js (v16+)
*   npm

### 1. Projeyi Klonlayın
```bash
git clone https://github.com/kullaniciadi/travel-booking-system.git
cd travel-booking-system
```

### 2. Bağımlılıkları Yükleyin
Ana dizinde aşağıdaki komutu çalıştırın:
```bash
npm install
```

### 3. Servisleri Başlatın
Tüm mikroservisleri aynı anda başlatmak için hazırlanmış scripti kullanabilirsiniz:

```bash
# Windows (PowerShell)
.\baslat.ps1

# veya tek tek elle:
# Terminal 1:
npm run start:flight
# Terminal 2:
npm run start:hotel
# Terminal 3:
npm run start:payment
# Terminal 4:
npm run start:car
# Terminal 5 (Orchestrator):
npm run start:orchestrator
```

### 4. Arayüzü Açın
`client/index.html` dosyasını tarayıcınızda açın veya Live Server kullanın.

---

## 🧪 Test Senaryoları (Demo)

### ✅ Senaryo A: Her Şey Yolunda
*   Tüm servisler çalışırken "ARA" butonuna basın.
*   **Sonuç:** Uçuş, Otel, Araba ve Ödeme kartlarının hepsi dolar. Yeşil "Başarılı" mesajı görünür.

### ⚠️ Senaryo B: Kısmi Hata (Circuit Breaker)
*   Araba servisini durdurun (Termimali kapatın) veya kod içinden gecikmeyi artırın.
*   "ARA" butonuna basın.
*   **Sonuç:** Sistem bir süre bekler (Timeout), ardından Circuit Breaker devreye girer.
*   Uçak ve Otel bilgileri gelir, ancak Araba kartında **"Hata: Servis Erişilemiyor"** yazar.
*   **Önemli:** Sistem çökmez, kullanıcı diğer hizmetleri görmeye devam eder.

---

## 📂 Kod Rehberi

Jüri veya inceleyenler için önemli kod blokları:

| Kavram | Dosya | Açıklama |
| :--- | :--- | :--- |
| **Circuit Breaker** | `apps/trip-orchestrator/.../trip-orchestrator.service.ts` | Opossum kütüphanesi ile devre kesici tanımları. |
| **Orchestration** | `apps/trip-orchestrator/.../trip-orchestrator.service.ts` | `Promise.allSettled` ile paralel istek yönetimi. |
| **Correlation ID** | `libs/common/middleware/correlation.middleware.ts` | İsteklere benzersiz ID atayan middleware. |

---

## 👨‍💻 İletişim

*   **Geliştirici:** Yusuf GÜNEL
*   **Öğrenci No:** 224410055

---
*Bu proje Yazılım Mühendisliği dersi kapsamında geliştirilmiştir.*
