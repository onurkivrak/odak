# Odak PWA

Android Chrome üzerinden ana ekrana kurulabilen bir PWA ve Web Push sunucusu.

## Gerekenler
- Node.js 18+
- HTTPS destekleyen bir hosting (Render, Railway vb.)
- Android Chrome

## Yerelde çalıştırma
1. `npm install`
2. `npm run keys` komutuyla VAPID anahtarları üret.
3. `.env.example` dosyasını `.env` olarak kopyala ve anahtarları gir.
4. Ortam değişkenlerini hosting paneline ekle. Yerelde `.env` kullanacaksan `dotenv` kurup server.js başına `require('dotenv').config()` ekle.
5. `npm start`

> Web Push için canlı ortam HTTPS olmalı. Bildirimler, sunucuda saklanan görev saatleri geldiğinde sunucunun cron göreviyle gönderilir. Saatler sunucunun yerel saat dilimine göredir; hosting saat dilimini Europe/Istanbul olarak ayarla.

## Android'e kurulum
Siteyi HTTPS adresinde aç → Chrome menüsü → Uygulamayı yükle / Ana ekrana ekle.
Uygulamada “Bildirimleri etkinleştir” düğmesine dokunup izin ver.

## Notlar
Bu proje başlangıç sürümüdür. Veriler basit JSON dosyasında tutulur; üretim kullanımında kalıcı disk/veritabanı ve kullanıcı kimlik doğrulaması eklenmelidir. Görevler şu an tek kullanıcı için ortak sunucu verisidir. Birden fazla kullanıcıya açmadan önce hesap ve veri izolasyonu ekleyin.
