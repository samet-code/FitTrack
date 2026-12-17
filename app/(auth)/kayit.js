import React,{useState} from 'react';
import {Alert} from 'react-native';
import {createUserWithEmailAndPassword,updateProfile} from 'firebase/auth';
import {auth,firebaseConfigured} from '../../config/firebase';
import {profilKaydet} from '../../services/firestoreService';
import {firebaseHataMesaji} from '../../utils/firebaseErrors';
import {useRouter} from 'expo-router';
import {Sayfa,Baslik,Yazi,Kart,Alan,Buton} from '../../components/UI';
import {COLORS} from '../../constants/theme';
export default function Kayit(){
 const r=useRouter(),[name,N]=useState(''),[email,E]=useState(''),[password,P]=useState(''),[busy,B]=useState(false);
 async function go(){
  if(!firebaseConfigured)return Alert.alert('Firebase kurulumu eksik','Önce README’deki Firebase adımlarını tamamla. Gerçek Firebase Web yapılandırması olmadan hesap açılamaz.');
  if(!name.trim()||!email.trim()||password.length<6)return Alert.alert('Bilgileri kontrol et','Adını ve e-postanı doldur; şifren en az 6 karakter olsun.');
  B(true);
  try{
   const c=await createUserWithEmailAndPassword(auth,email.trim(),password);
   await updateProfile(c.user,{displayName:name.trim()});
   try{await profilKaydet(c.user.uid,{name:name.trim(),email:email.trim(),dailyGoal:8000,reminderEnabled:false,reminderHour:18,reminderMinute:0});}
   catch(e){Alert.alert('Hesap açıldı, profil kaydedilemedi',`Firestore veritabanını oluşturup firestore.rules kurallarını yayımla. Ayrıntı: ${firebaseHataMesaji(e)}`);return;}
  }catch(e){Alert.alert('Kayıt oluşturulamadı',firebaseHataMesaji(e));}
  finally{B(false);}
 }
 return <Sayfa style={{justifyContent:'center',flexGrow:1}}><Baslik>Yeni başlangıç</Baslik><Yazi>FitTrack hesabını oluştur.</Yazi>{!firebaseConfigured&&<Kart style={{backgroundColor:COLORS.peach}}><Yazi bold>Firebase bağlantısı henüz ayarlanmamış.</Yazi><Yazi>README’deki Firebase Console adımlarını tamamlayıp .env dosyasını doldur.</Yazi></Kart>}<Kart><Alan etiket="Ad Soyad" value={name} onChangeText={N} placeholder="Adın"/><Alan etiket="E-posta" value={email} onChangeText={E} placeholder="ornek@mail.com" autoCapitalize="none" keyboardType="email-address"/><Alan etiket="Şifre" value={password} onChangeText={P} placeholder="En az 6 karakter" secureTextEntry/><Buton baslik={busy?'Kaydediliyor...':'Hesap Oluştur'} onPress={go} disabled={busy}/><Buton baslik="Giriş ekranına dön" onPress={()=>r.replace('/giris')} renk={COLORS.lavender} metinRengi={COLORS.text}/></Kart></Sayfa>
}
