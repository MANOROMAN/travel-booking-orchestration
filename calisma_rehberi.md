# 📘 API Orkestrasyonu ve Resilience (Dayanıklılık) Projesi
**(Örnek Senaryo: Seyahat Rezervasyon Sistemi)**

## 1. Projenin Konusu ve Amacı
Bu projenin temel amacı, **Dağıtık Sistemlerde API Orkestrasyonu** mimarisini ve hatalara karşı **Dayanıklılık (Resilience)** desenlerini uygulamalı olarak göstermektir.

Proje, bir "Seyahat Rezervasyon Sistemi" simülasyonu üzerinden şu teknik hedefleri gerçekleştirir:
*   Mikroservisler arası iletişimin tek bir noktadan yönetimi (Orkestrasyon).
*   Servis kesintilerinde sistemin çökmesini engelleyen mekanizmalar (Circuit Breaker).
*   Farklı verilerin birleştirilerek sunulması (Data Aggregation).

---

## 2. Kod İnceleme Rehberi (Neresi Nerede?)

Hocalarım veya jüri, "Bu kavramı kodda nerede kullandın?" derse doğrudan bu dosyaları ve satırları gösterebilirsiniz:

### 1️⃣ API Orkestrasyonu (Orchestration)
Kullanıcıdan gelen tek bir isteği alıp (Uçuş, Otel, Araç, Ödeme) servislerine dağıttığımız yer.
*   **Dosya:** `apps/trip-orchestrator/src/trip-orchestrator.service.ts`
*   **Satır:** `61-72` (Promise.allSettled)
*   **Açıklama:** Burada 4 farklı servise **Paralel** istek atıyoruz. `Promise.allSettled` kullanarak biri hata alsa bile diğerlerini bekliyoruz.

### 2️⃣ Devre Kesici (Circuit Breaker)
Servis hata verdiğinde sistemi koruyan mekanizma.
*   **Dosya:** `apps/trip-orchestrator/src/trip-orchestrator.service.ts`
*   **Satır:** `21-34` (Otel Circuit Breaker Tanımı)
*   **Satır:** `37-51` (Araç Circuit Breaker Tanımı)
*   **Satır:** `63-64` (Kullanımı)
*   **Not:** `options` kısmında timeout süresinin **2000ms** (2 saniye) olduğunu gösterebilirsiniz.

### 3️⃣ Kompozit Endpoint (Data Aggregation)
Tüm servislerden gelen verileri toplayıp tek bir JSON paketi yaptığımız yer.
*   **Dosya:** `apps/trip-orchestrator/src/trip-orchestrator.service.ts`
*   **Satır:** `74-81` (Return object)
*   **Açıklama:** Burada `flight`, `hotel`, `car` ve `payment` sonuçlarını `error` kontrolü yaparak birleştiriyoruz.

### 4️⃣ Korelasyon ID (Correlation Middleware)
İsteğe bir ID yapıştırıp takip ettiğimiz yer.
*   **Dosya:** `apps/trip-orchestrator/src/trip-orchestrator.module.ts`
*   **Satır:** `21-25` (Middleware Entegrasyonu)
*   **Açıklama:** Gelen her isteğe otomatik olarak bir ID atayan ara katman (Middleware) burada tanımlı.

---

## 3. Temel Teknik Kavramlar

### 1. Kompozit Endpoint (Composite Endpoint)
Tek bir API çağrısıyla birden fazla farklı servisten veri toplama işlemidir. Projedeki `/trip` endpoint'i, kullanıcıdan tek bir istek alır; arka planda uçuş, otel ve ödeme verilerini **birleştirip (aggregate)** tek bir JSON yanıtı döner.

### 2. Devre Kesici (Circuit Breaker)
Bir servis (örn. Otel Servisi) sürekli hata verdiğinde veya yanıt veremez hale geldiğinde, o servise giden trafiği keserek sistemin geri kalanını koruyan mekanizmadır. Bu sayede "Zincirleme Hata" (Cascading Failure) engellenir.

### 3. Zaman Aşımı (Timeouts)
Bir servisten yanıt beklenirken sistemin süresiz olarak kilitlenmesini engellemek için belirlenen maksimum bekleme süresidir (Projede 2 saniye).

### 4. Korelasyon (Correlation ID)
Dağıtık sistemlerde bir isteğin (Request) tüm servisler üzerindeki yolculuğunu takip etmek için atanan benzersiz kimliktir (örn: `req-123`). Hata ayıklama ve log takibi (Tracing) için kritiktir.

---

## 4. Kritik Sorular ve Cevapları

### ❓ Soru: "Circuit Breaker olmasaydı ne olurdu?"
**Cevap:** "Otel servisi yanıt vermediğinde, ona istek gönderen Ana Servis (Orchestrator) de beklemeye başlar ve kaynakları tükenirdi. Bu durum, çalışan diğer servislerin de etkilenmesine ve sistemin tamamen çökmesine (Cascading Failure) yol açardı."

### ❓ Soru: "Neden Paralel İstek (Promise.all) kullandın?"
**Cevap:** "Performans için. Servisleri sırayla (Uçuş -> Otel -> Araç) çağırsaydık toplam süre 3 katına çıkardı. Paralel çağırarak en yavaş servis kadar (max 2-3 sn) bekliyoruz."

---

## 5. Başlatma
1.  Terminale gidin: `npm run start:all` (veya ilgili script).
2.  Frontend: `client/index.html` dosyasını tarayıcıda açın.

Başarılar.
