import { initializeApp } from "firebase/app";

import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import { getReactNativePersistence, initializeAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCkj4_YtH_TxQDJ9z_HmJYs16RZIc7Gfno",
  authDomain: "rickandmortyapp-4db25.firebaseapp.com",
  projectId: "rickandmortyapp-4db25",
  storageBucket: "rickandmortyapp-4db25.firebasestorage.app",
  messagingSenderId: "64067746439",
  appId: "1:64067746439:web:5591937482229d8eaf9622",
};

export const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});
