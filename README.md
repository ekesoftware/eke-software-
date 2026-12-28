<div align="center">

# √ KÖKLÜ AVCI — Köklü İfadeler Analiz Platformu

**8. Sınıf LGS Köklü İfadeler için yüzdelik konu analizi yapan Android oyun APK'si ve GitHub Pages konu anlatımı / soru çözüm sitesi.**

[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge)](LICENSE)
[![Platform](https://img.shields.io/badge/Platform-Android%20APK%20%7C%20Web-38bdf8?style=for-the-badge)](https://www.kokluavci-tr.run.place/)
[![Curriculum](https://img.shields.io/badge/M%C3%BCfredat-8.%20S%C4%B1n%C4%B1f%20LGS-a855f7?style=for-the-badge)](#kapsam)
[![Status](https://img.shields.io/badge/Durum-Aktif-f59e0b?style=for-the-badge)](#yol-haritasi)

<p>
  <a href="https://www.kokluavci-tr.run.place/"><b>🌐 Konu Anlatım Sitesi</b></a> •
  <a href="oyun.html"><b>🎮 Web Oyunu</b></a> •
  <a href="#android-apk-paketleme-capacitor"><b>📱 APK Kurulum</b></a> •
  <a href="#dns--ssl--404-kontrol-listesi"><b>🛠 DNS / SSL</b></a>
</p>

</div>

---

## 🎯 Nasıl Çalışır?

| Adım | Bileşen | Açıklama |
| :--- | :--- | :--- |
| **1** | 📱 **Oyun Motoru (`oyun.html`)** | Çoktan seçmeli Köklü İfadeler sorularını konu etiketiyle çözdürür. |
| **2** | 📊 **Yüzdelik Analiz** | Her alt başlık için `% anlama` ve `% eksik` bar grafiği üretir. |
| **3** | 🔗 **Siteye Git** | Eksik konuya özel `SITE_URL + #video-...` bağlantısını dış tarayıcıda açar. |
| **4** | 🎬 **Web Sitesi (`index.html`)** | Konu özeti ve YouTube video anlatım alanlarını barındırır. |

---

## 📚 Kapsam ve Hash Eşleşmeleri

| Alt Başlık | Hash Çıpası | Soru Etiketi |
| :--- | :--- | :--- |
| Tam Kare Sayılar ve Karekök Alma | `#video-tam-kare` | `tam-kare` |
| a√b Yazımı ve Kök İçine Alma | `#video-koklu` | `koklu` |
| Çarpma ve Bölme İşlemleri | `#video-carpim-bolum` | `carpim-bolum` |
| Toplama ve Çıkarma İşlemleri | `#video-toplama-cikarma` | `toplama-cikarma` |
| Yaklaşık Değer ve LGS Yeni Nesil | `#video-yaklasik` | `yaklasik` |

---

## 📁 Proje Yapısı

```text
.
├── index.html          # GitHub Pages konu anlatım & video sitesi
├── oyun.html           # Analizli oyun motoru (Web + Android APK)
├── data/
│   └── sorular.json    # Konu / hash / soru verileri
├── CNAME               # Özel domain ayarı (hazır olduğunda)
├── LICENSE             # MIT Lisans
├── .gitignore
└── README.md
```

---

## 📱 Android APK Paketleme (Capacitor)

```bash
# 1. Proje klasörü ve bağımlılıklar
npm init -y
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/browser

# 2. Capacitor başlat
npx cap init "Koklu Avci" "com.kokluavci.app" --web-dir www

# 3. Web dosyalarını www/ içine kopyala
mkdir -p www/data
cp oyun.html www/index.html
cp data/sorular.json www/data/sorular.json

# 4. Android platformunu ekle ve senkronize et
npx cap add android
npx cap sync android

# 5. Debug APK üret
cd android
./gradlew assembleDebug
```

`oyun.html` içindeki `openExternal(url)` fonksiyonu, `@capacitor/browser` eklentisi varsa bağlantıyı doğrudan **harici tarayıcıda** açar; web ortamında ise `window.open` kullanır.

---

## 🛠 DNS / SSL / 404 Kontrol Listesi

Özel domain (`kokluavci-tr.run.place`) tam oturana kadar varsayılan URL olarak `https://eymen123173.github.io/koklu-analiz-platform-Koklu-avcii/` kullanılmalıdır.

- [ ] **GitHub Pages Kaynağı:** Repo `Settings → Pages` altında `Deploy from a branch` → `main` / `/ (root)` seçili olmalı.
- [ ] **CNAME:** Özel domain hazır değilse GitHub Pages'te `Custom domain` alanını boş bırakın (aksi halde `github.io` yerine bozuk domain'e yönlendirir).
- [ ] **Apex Domain A Kayıtları (`kokluavci-tr.run.place`):** Aşağıdaki 4 GitHub Pages IP'sine yönlendirin:
  - `185.199.108.153`
  - `185.199.109.153`
  - `185.199.110.153`
  - `185.199.111.153`
- [ ] **`www` CNAME Kaydı (`www.kokluavci-tr.run.place`):** `eymen123173.github.io` adresine CNAME olmalı.
- [ ] **Enforce HTTPS:** DNS oturduktan sonra GitHub Pages ayarlarında `Enforce HTTPS` kutucuğunu aktif edin.
- [ ] **404 / Boş Sayfa:** Repo kökünde `index.html` dosyası olduğundan emin olun ve tarayıcı önbelleğini temizleyerek test edin.

---

## 🗺 Yol Haritasi

- [x] GitHub Pages konu anlatımı ve `#video-*` çıpaları
- [x] Analizli oyun motoru (`oyun.html`) ve `data/sorular.json`
- [ ] Her konu için YouTube `iframe` video ID'lerinin eklenmesi
- [ ] Özel domain apex DNS ve `Enforce HTTPS` aktivasyonu
- [ ] Google Play / imzalı release APK çıkışı

---

## 📄 Lisans

Bu proje [MIT Lisansı](LICENSE) ile lisanslanmıştır.
