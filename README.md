# Discord Eglence Botu

![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![discord.js](https://img.shields.io/badge/discord.js-v14-blue)
![License](https://img.shields.io/badge/license-MIT-green)

Sadece eglence odakli komutlar icin hazirlanmis, `discord.js v14` tabanli modern bir Discord botu.

Bu proje; slash komut sistemi, moduler klasor yapisi ve kolay genisletilebilir mimarisi ile sohbeti canlandiran bir eglence botu sunar.

## Ozellikler

- Sadece eglence komutlarina odaklanan sade yapi
- `discord.js v14` ile gelistirilmis modern slash komut sistemi
- Moduler komut klasor yapisi
- Sik gorunumlu ortak embed tasarimi
- Hizli test icin guild bazli komut deploy destegi
- Global ve guild komut temizleme scriptleri
- Yeni komut eklemeye uygun kolay genisletilebilir yapi

## Komutlar

### Menu

- `/yardim` Tüm eglence komutlarini listeler

### Eglence

- `/8ball` Rastgele gizemli cevap verir
- `/zar` Zar atar
- `/secim` Verdigin seceneklerden birini secer
- `/sps` Botla tas kagit makas oynarsin
- `/sansli-sayi` Gunun sansli sayisini verir
- `/gunluk-fal` Rastgele gunluk fal yorumu verir
- `/gunun-ruhu` Gunun enerjisini soyler
- `/mini-test` Kisa bilgi sorusu sorar
- `/bunu-mu-su-mu` Rastgele tercih sorusu uretir
- `/gercek-mi-cesaret-mi` Gercek veya cesaret gorevi verir
- `/ters-yazi` Yazdigin metni ters cevirir
- `/emoji-yagmur` Sectigin emoji ile mini yagmur yapar
- `/ask-olcer` Iki kisi arasindaki ask seviyesini hesaplar
- `/uyum` Iki kisi arasindaki uyumu hesaplar
- `/kac-cm` Tamamen saka amacli rastgele sonuc verir
- `/profil-yorumla` Profil icin eglenceli yorum uretir
- `/iltifat` Rastgele iltifat yollar
- `/roast` Yumusak bir roast mesaji yollar
- `/caps-uret` Hazir caps metni uretir

## Klasor Yapisi

```text
src/
  commands/
    fun/
    general/
  data/
  utils/
  clear-commands.js
  config.js
  deploy-commands.js
  index.js
```

Not: `general` klasorunde su an sadece `/yardim` komutu bulunur.

## Kurulum

### 1. Bagimliliklari kur

```bash
npm install
```

### 2. Ortam degiskenlerini ayarla

`.env.example` dosyasini `.env` olarak kopyalayip doldur:

```env
DISCORD_TOKEN=bot_tokenin
CLIENT_ID=uygulama_id
GUILD_ID=test_sunucu_id
```

### 3. Komutlari yukle

Test sunucusuna hizli yuklemek icin:

```bash
npm run deploy
```

Global yuklemek istersen:

```bash
npm run deploy:global
```

### 4. Botu baslat

```bash
npm start
```

## Komut Temizleme

Eski slash komut kayitlari karistiysa:

```bash
npm run clear:guild
npm run clear:global
npm run deploy
```

## GitHub Icin Notlar

- `.env` dosyasini kesinlikle GitHub'a yukleme
- `node_modules` klasorunu repoya ekleme
- Token paylastiysan Discord Developer Portal uzerinden yenile

## Gelistirme

Yeni komut eklemek icin `src/commands/fun` altina yeni bir `.js` dosyasi ekleyebilirsin. Bot baslangicta komutlari otomatik tarar ve deploy sirasinda Discord'a yukler.

## Lisans

Bu proje `MIT` lisansi ile sunulmaktadir.
