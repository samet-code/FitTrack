import {collection,doc,addDoc,deleteDoc,updateDoc,getDocs,getDoc,onSnapshot,orderBy,query,setDoc,serverTimestamp,runTransaction} from 'firebase/firestore'; import {db} from '../config/firebase';
const activitiesRef=uid=>collection(db,'users',uid,'activities'), profileRef=uid=>doc(db,'users',uid), badgesRef=uid=>collection(db,'users',uid,'achievements');
const documents=s=>s.docs.map(d=>({...d.data(),id:d.id}));
export function aktiviteEkle(uid,item){return addDoc(activitiesRef(uid),{...item,createdAt:serverTimestamp()});}
export function aktiviteSil(uid,id){return deleteDoc(doc(db,'users',uid,'activities',id));}
export function aktiviteGuncelle(uid,id,data){return updateDoc(doc(db,'users',uid,'activities',id),data);}
export async function aktiviteleriGetir(uid){return documents(await getDocs(activitiesRef(uid)));}
export function aktiviteleriDinle(uid,cb,err){return onSnapshot(query(activitiesRef(uid),orderBy('createdAt','desc')),s=>cb(documents(s)),err);}
export function profiliDinle(uid,cb,err){return onSnapshot(profileRef(uid),s=>cb(s.exists()?s.data():null),err);}
export async function profiliGetir(uid){const s=await getDoc(profileRef(uid));return s.exists()?s.data():null;}
export function profilKaydet(uid,data){return setDoc(profileRef(uid),data,{merge:true});}
export function rozetleriDinle(uid,cb,err){return onSnapshot(badgesRef(uid),s=>cb(documents(s)),err);}
export async function rozetKaydet(uid,badge){const ref=doc(db,'users',uid,'achievements',badge.id);return runTransaction(db,async t=>{if((await t.get(ref)).exists())return false;t.set(ref,{name:badge.name,earnedAt:serverTimestamp()});return true;});}