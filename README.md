# FitTrack

Expo Router ve JavaScript ile fiziksel aktivite takip uygulaması. Görsel düzen PDF föyüne yakındır; renklerde hafif dokunuşlar yapılmıştır.

## Web sürümü

Web önizlemesi GitHub Pages üzerinde yayınlanır. Kaynak depoya yapılan `main` push'ları `.github/workflows/pages.yml` ile web sürümünü derleyip yayınlar. Firebase yapılandırma değerlerini GitHub deposunda **Settings → Secrets and variables → Actions** bölümüne `EXPO_PUBLIC_FIREBASE_API_KEY`, `EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN`, `EXPO_PUBLIC_FIREBASE_PROJECT_ID`, `EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET`, `EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` ve `EXPO_PUBLIC_FIREBASE_APP_ID` adlarıyla ekle.

`npm run build:web` web çıktısını `dist/` klasörüne üretir. `dist/`, derleme çıktısı olduğu için depoya eklenmez. GitHub Pages, mobil GPS haritası ve cihaz bildirimlerini desteklemez; bu özellikler Expo Go/native uygulamada kullanılabilir.

## İlk kurulum: Firebase

Kayıt ve veritabanının çalışması için kendi Firebase projen gerekir. PDF’deki Firestore Data ekran görüntüsünü oluşturmak için de bu adımlar gereklidir.

1. [Firebase Console](https://console.firebase.google.com/) üzerinden `FitTrack` adlı bir proje oluştur.
2. Project Overview → **Add app** → Web (</>) seçip uygulamayı kaydet. Firebase’in verdiği `firebaseConfig` nesnesindeki altı değeri al.
3. Bu klasörde `.env.example` dosyasını `.env` olarak kopyala. `.env` içindeki `EXPO_PUBLIC_FIREBASE_...` satırlarına Web config’teki `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId` ve `appId` değerlerini karşılıklarıyla yaz. Örnek değerleri bırakma. `.env` Git’e eklenmez.
4. Firebase Console → **Authentication** → **Get started** → **Sign-in method** → **Email/Password** yöntemini etkinleştir ve kaydet.
5. Firebase Console → **Firestore Database** → **Create database** ile veritabanını oluştur. PDF’nin önerdiği bölgeyi seç. Oluşturduktan sonra **Rules** sekmesine [firestore.rules](firestore.rules) içeriğini yayımla.
6. Proje klasöründe Expo sunucusunu kapatıp yeniden başlat: `npm start -- --clear`. Expo, `.env` değerlerini açılışta yükler.
7. Uygulamada kayıt ol. Başarılı kayıttan sonra Firestore → **Data** ekranında `users/{kullanıcı UID}` profil belgesi oluşur. PDF örneğindeki `activities` alt koleksiyonunu göstermek için uygulamada bir aktivite kaydet.

> Firebase Web yapılandırma değerleri uygulama istemcisi içindir; veritabanı güvenliğini API anahtarı değil, yayımlanan Firestore Rules sağlar. Firebase servis hesabı anahtarı veya şifreyi uygulamaya koyma.

## Çalıştırma

```powershell
npm install
npm start -- --clear
```

Gerçek cihazda GPS ve hareket sensörü daha iyi çalışır. Konum arka planda izlenmez. Pedometer desteklenmeyen cihazlarda adım sayısı elle girilebilir. Harita için iOS/Android native build gerekir; web’de `react-native-maps` desteklenmez. Bildirimler yereldir.
