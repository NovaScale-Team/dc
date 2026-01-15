# 📚 Project Wiki (N4V Moderator System)

Welcome to the official wiki for **N4V Moderator System**, a comprehensive Discord bot solution with a web dashboard.

---

## 🌍 Language / Dil
- [English (#english)](#english)
- [Türkçe (#türkçe)](#türkçe)

---

<a name="english"></a>
## 🇺🇸 English Version

### 🚀 Overview
**N4V Moderator System** is a powerful Discord bot designed for server management, moderation, and user engagement. It includes a built-in web dashboard for easy configuration and real-time monitoring.

### 🛠 Installation
1.  **Clone the project:** Download or clone the repository to your local machine.
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Configure:** Edit `config.json` with your bot token, IDs, and settings.
4.  **Environment Variables:** Copy `.env.example` to `.env` and fill in any required keys.

### 📂 Project Structure
- `index.js`: Main bot entry point.
- `dashboard/`: Web interface files (Express server, HTML, CSS, JS).
- `commands/`: Folder containing all bot command logic.
- `events/`: Folder for handling Discord events (messages, joins, etc.).
- `croxydb/`: Local database storage.

### 🎮 How to Run
- **Start the Dashboard:**
  ```bash
  npm run start
  ```
- **Start the Bot:**
  ```bash
  npm run bot
  ```

### ✨ Features
- **Moderation:** Professional tools including `ban`, `kick`, `mute`, `warn`, `timeout`, and `forceban`.
- **XP & Level System:** Reward active users with a custom leveling system, XP rewards, and leaderboards.
- **Server Protection:** Anti-link (reklam), Anti-curse (küfür), CapsLock protection, and account security.
- **Registration System:** Custom registration flows to welcome new members.
- **Utilities:** `avatar`, `banner`, `server info`, `user info`, `poll`, and `giveaway` systems.
- **Web Dashboard:** Full control over your bot through a modern, responsive web interface.
- **Logs:** Detailed `mod-log` and `giriş-çıkış` (join-leave) tracking for transparency.

---

<a name="türkçe"></a>
## 🇹🇷 Türkçe Versiyon

### 🚀 Genel Bakış
**N4V Moderator System**, sunucu yönetimi, moderasyon ve kullanıcı etkileşimi için tasarlanmış güçlü bir Discord botudur. Kolay yapılandırma ve gerçek zamanlı izleme için yerleşik bir web paneli içerir.

### 🛠 Kurulum
1.  **Projeyi Klonlayın:** Dosyaları indirin veya yerel makinenize klonlayın.
2.  **Bağımlılıkları Yükleyin:**
    ```bash
    npm install
    ```
3.  **Yapılandırma:** `config.json` dosyasını bot tokeniniz, ID'leriniz ve ayarlarınızla düzenleyin.
4.  **Ortam Değişkenleri:** `.env.example` dosyasını `.env` olarak kopyalayın ve gerekli anahtarları doldurun.

### 📂 Proje Yapısı
- `index.js`: Botun ana giriş noktası.
- `dashboard/`: Web arayüzü dosyaları (Express sunucusu, HTML, CSS, JS).
- `commands/`: Tüm bot komut mantığını içeren klasör.
- `events/`: Discord olaylarını (mesajlar, katılmalar, vb.) işleyen klasör.
- `croxydb/`: Yerel veritabanı depolaması.

### 🎮 Çalıştırma
- **Paneli Başlat:**
  ```bash
  npm run start
  ```
- **Botu Başlat:**
  ```bash
  npm run bot
  ```

### ✨ Özellikler
- **Moderasyon:** `ban`, `kick`, `mute`, `warn`, `timeout` ve `forceban` gibi profesyonel araçlar.
- **XP & Seviye Sistemi:** Aktif kullanıcıları özel seviye sistemi, XP ödülleri ve sıralama listeleri ile ödüllendirin.
- **Sunucu Koruması:** Reklam engelleme, küfür engelleme, CapsLock koruması ve hesap güvenliği.
- **Kayıt Sistemi:** Yeni üyeler için özelleştirilebilir kayıt sistemi.
- **Araçlar:** `avatar`, `banner`, `sunucu bilgi`, `kullanıcı bilgi`, `anket` ve `çekiliş` sistemleri.
- **Web Paneli:** Modern ve duyarlı bir web arayüzü üzerinden botunuzun tam kontrolünü sağlayın.
- **Loglar:** Şeffaflık için detaylı `mod-log` ve `giriş-çıkış` takibi.

---
*Created by N4V Team*
