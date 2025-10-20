import React, { createContext, useEffect, useState } from 'react';
import app from '../Firebase/Firebase';
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";



 export const  AuthContext = createContext();

 const auth = getAuth(app);

const AuthProvider = ({children}) => {

      const [user, setUser] = useState(null);
      const [loading, setLoading]= useState(true);

      console.log(loading, user);

      const createUser = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
      }

      const updateUser = (updateData)=> {
         return updateProfile(auth.currentUser , updateData)
      }
       
      const signIn = (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
      };

      const logOut = () => {
          return signOut(auth);
      };


      useEffect(()=> {
       const unsubsribe= onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });
        return ()=> {
              unsubsribe();
        }
      },[]) 
    
      const authData = { 
        user,
        setUser,
        createUser,
        signIn,
        logOut,
        loading,
        setLoading,
        updateUser,
      };

    return <AuthContext value ={authData}>{children}</AuthContext>;
        
    
};

export default AuthProvider;