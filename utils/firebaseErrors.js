export function firebaseHataMesaji(error) {
  switch (error?.code) {
    case 'auth/operation-not-allowed':
      return 'Firebase Console → Authentication → Sign-in method bölümünde E-posta/Şifre yöntemini etkinleştir.';
    case 'auth/email-already-in-use':
      return 'Bu e-posta ile daha önce hesap açılmış. Giriş yapmayı dene.';
    case 'auth/invalid-email':
      return 'E-posta adresini kontrol et.';
    case 'auth/weak-password':
      return 'Şifre en az 6 karakter olmalı.';
    case 'auth/invalid-api-key':
    case 'auth/api-key-not-valid':
      return 'Firebase bağlantı bilgileri eksik veya yanlış. README’deki Firebase kurulumunu tamamlayıp uygulamayı yeniden başlat.';
    case 'auth/network-request-failed':
      return 'Firebase’e ulaşılamadı. İnternet bağlantını kontrol edip tekrar dene.';
    case 'permission-denied':
    case 'firestore/permission-denied':
      return 'Firestore erişimi reddedildi. firestore.rules dosyasındaki kuralları Firebase Console’da yayımla.';
    default:
      return error?.message || 'Beklenmeyen bir hata oluştu.';
  }
}
