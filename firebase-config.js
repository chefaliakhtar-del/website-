// Firebase Configuration for CURRYS 'N' CHUTNEY Live Admin Panel

window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBVo97aQkhGJOvLv74V611PNQcvyRoIawA",
  authDomain: "currys-n-chutney.firebaseapp.com",
  projectId: "currys-n-chutney",
  storageBucket: "currys-n-chutney.firebasestorage.app",
  messagingSenderId: "534697271109",
  appId: "1:534697271109:web:adb0c06d5d05ee11fce82c",
};

window.isFirebaseConfigured = function () {
  const c = window.FIREBASE_CONFIG;
  return Boolean(c && c.apiKey && c.projectId && c.appId);
};
