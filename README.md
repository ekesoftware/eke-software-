<div align="center">

# √ KÖKLÜ AVCI — Köklü İfadeler Analiz Platformu

**8. Sınıf LGS Köklü İfadeler için yüzdelik konu analizi yapan Android oyun APK'si ve GitHub Pages konu anlatımı / soru çözüm sitesi.**

[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge)](LICENSE)
[![Platform](https://img.shields.io/badge/Platform-Android%20APK%20%7C%20Web-38bdf8?style=for-the-badge)](https://eymen123173.github.io/koklu-analiz-platform-Koklu-avcii/)
[![Curriculum](https://img.shields.io/badge/M%C3%BCfredat-8.%20S%C4%B1n%C4%B1f%20LGS-a855f7?style=for-the-badge)](#kapsam)
[![Status](https://img.shields.io/badge/Durum-Geli%C5%9Ftiriliyor-f59e0b?style=for-the-badge)](#yol-haritasi)

<p>
  <a href="https://eymen123173.github.io/koklu-analiz-platform-Koklu-avcii/"><b>🌐 Konu Anlatım Sitesi</b></a> •
  <a href="#nasil-calisir"><b>🎮 Oyun & Analiz Akışı</b></a> •
  <a href="#proje-yapisi"><b>📁 Dosya Yapısı</b></a>
</p>

</div>

---

> [!TIP]
> **Temel Fikir:** Öğrenci önce **APK oyununda** köklü ifadeler sorularını çözer; sistem hangi alt konuda ne kadar eksiği olduğunu `%` olarak hesaplar ve tek tıkla **GitHub Pages** üzerindeki ilgili video bölümüne (`#video-...`) yönlendirir.

---

## 🎯 Nasıl Çalışır?

| Adım | Bileşen | Ne Yapar? |
| :--- | :--- | :--- |
| **1** | 📱 **Android Oyun (APK)** | Soruları çözdürür, doğru/yanlış ve konu etiketlerini toplar. |
| **2** | 📊 **Yüzdelik Analiz** | Her alt başlık için anlama ve eksik yüzdesini çıkarır. |
| **3** | 🔗 **Siteye Git Butonu** | Eksik konuya özel bağlantıyla web sitesine yönlendirir. |
| **4** | 🎬 **GitHub Pages Sitesi** | Konu anlatımı ve soru çözüm videolarını sunar. |

---

## 📚 Kapsam (Köklü İfadeler)

- 🟩 **Tam Kare Sayılar & Karekök Alma** (`#video-tam-kare`)
- 🟦 **`a√b` Yazımı & Kök İçine Alma** (`#video-koklu`)
- 🟨 **Çarpma & Bölme İşlemleri** (`#video-carpim-bolum`)
- 🟪 **Toplama & Çıkarma İşlemleri** (`#video-toplama-cikarma`)
- 🟧 **Yaklaşık Değer & LGS Yeni Nesil** (`#video-yaklasik`)

---

## 📁 Proje Yapısı

```text
koklu-analiz-platform-Koklu-avcii/
├── 📄 index.html        # Konu anlatımı & soru çözüm videoları (GitHub Pages)
├── 🎮 oyun.html         # Soru/oyun motoru + yüzdelik analiz + "Siteye Git"
├── 📜 LICENSE           # MIT Lisansı
├── 🙈 .gitignore        # Gereksiz ve derleme dosyaları
└── 📖 README.md         # Proje dokümantasyonu
