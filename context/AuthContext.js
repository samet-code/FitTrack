import React,{createContext,useContext,useEffect,useState} from 'react';
import {onAuthStateChanged} from 'firebase/auth'; import {auth} from '../config/firebase';
const C=createContext(null);
export function AuthProvider({children}) { const [user,setUser]=useState(null),[loading,setLoading]=useState(true),[registering,setRegistering]=useState(false); useEffect(()=>onAuthStateChanged(auth,u=>{setUser(u);setLoading(false)}),[]); return <C.Provider value={{user,loading,registering,setRegistering}}>{children}</C.Provider>; }
export function useAuth(){return useContext(C);}