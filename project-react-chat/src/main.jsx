import React from 'react';
import ReactDOM from 'react-dom/client';

import { BrowserRouter } from 'react-router'

import App from './components/App.jsx';

//import CSS
import 'bootstrap/dist/css/bootstrap.css';
import './index.css';

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBnY937KZlR3tpct6ay4pvzr5zFfQfGSFg",
  authDomain: "react-chat-au26a.firebaseapp.com",
  databaseURL: "https://react-chat-au26a-default-rtdb.firebaseio.com",
  projectId: "react-chat-au26a",
  storageBucket: "react-chat-au26a.firebasestorage.app",
  messagingSenderId: "607334137202",
  appId: "1:607334137202:web:79be978a0a5d87a632f1eb"
};

// Initialize Firebase
initializeApp(firebaseConfig);


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);