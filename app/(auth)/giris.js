import React,{useState} from 'react';
import {Alert,View} from 'react-native';
import {signInWithEmailAndPassword,sendPasswordResetEmail} from 'firebase/auth';
import {auth,firebaseConfigured} from '../../config/firebase';
import {firebaseHataMesaji} from '../../utils/firebaseErrors';
import {useRouter} from 'expo-router';
import {Sayfa,Baslik,Yazi,Kart,Alan,Buton} from '../../components/UI';
import {COLORS} from '../../constants/theme';
export default function Giris(){
 const r=useRouter(),[email,S]=useState(''),[password,P]=useState(''),[busy,B]=useState(false);
 async function login(){if(!firebaseConfigured)return Alert.alert('Firebase kurulumu eksik','README’deki Firebase adımlarını tamamlayıp .env dosyasını doldur.');if(!email.trim()||!password)return Alert.alert('Bilgileri kontrol et','E-posta ve şifreni gir.');B(true);try{await signInWithEmailAndPassword(auth,email.trim(),password)}catch(e){Alert.alert('Giriş yapılamadı',firebaseHataMesaji(e))}finally{B(false)}}
 async function reset(){if(!firebaseConfigured)return Alert.alert('Firebase kurulumu eksik','Önce Firebase yapılandırmasını tamamla.');if(!email.trim())return Alert.alert('E-posta gerekli','Şifre sıfırlama bağlantısı için e-postanı gir.');try{await sendPasswordResetEmail(auth,email.trim());Alert.alert('E-posta gönderildi','Şifre sıfırlama bağlantısını kontrol et.')}catch(e){Alert.alert('İşlem başarısız',firebaseHataMesaji(e))}}
 return <Sayfa style={{justifyContent:'center',flexGrow:1}}><Baslik>FitTrack</Baslik><Yazi>Hareketini takip et, hedeflerine ulaş.</Yazi>{!firebaseConfigured&&<Kart style={{backgroundColor:COLORS.peach}}><Yazi bold>Firebase bağlantısı henüz ayarlanmamış.</Yazi><Yazi>README’deki Firebase Console adımlarını tamamlayıp .env dosyasını doldur.</Yazi></Kart>}<Kart><Alan etiket="E-posta" value={email} onChangeText={S} placeholder="ornek@mail.com" autoCapitalize="none" keyboardType="email-address"/><Alan etiket="Şifre" value={password} onChangeText={P} placeholder="Şifren" secureTextEntry/><Buton baslik={busy?'Giriş yapılıyor...':'Giriş Yap'} onPress={login} disabled={busy}/><Buton baslik="Şifremi unuttum" onPress={reset} renk={COLORS.lavender} metinRengi={COLORS.text}/></Kart><View style={{flexDirection:'row',justifyContent:'center',gap:5}}><Yazi>Hesabın yok mu?</Yazi><Yazi onPress={()=>r.push('/kayit')} style={{color:COLORS.secondary}}>Kayıt ol</Yazi></View></Sayfa>
}
