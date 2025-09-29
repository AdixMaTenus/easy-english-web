// ВАЖНО: Работает только через http:// (локальный сервер) или на хостинге
const firebaseConfig = {
  apiKey: "AIzaSyCUzZePHpFQmtrY58ntwtRW7oU3OJjt5ks",
  authDomain: "easy-english-44ab9.firebaseapp.com",
  projectId: "easy-english-44ab9",
  storageBucket: "easy-english-44ab9.firebasestorage.app",
  messagingSenderId: "278778661841",
  appId: "1:278778661841:web:b2851a9a6a64770dca2ef0"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

document.getElementById("loginBtn")?.addEventListener("click", () => {
  const provider = new firebase.auth.GoogleAuthProvider();
  auth.signInWithPopup(provider);
});

auth.onAuthStateChanged(user => {
  const loginBtn = document.getElementById("loginBtn");
  const profile = document.getElementById("userProfile");
  const userName = document.getElementById("userName");
  const userPhoto = document.getElementById("userPhoto");
  if (user) {
    if(loginBtn) loginBtn.style.display = "none";
    if(profile){ profile.style.display = "flex"; }
    if(userName) userName.textContent = user.displayName || user.email;
    if(userPhoto) userPhoto.src = user.photoURL || "";
  } else {
    if(loginBtn) loginBtn.style.display = "inline-block";
    if(profile){ profile.style.display = "none"; }
  }
});

function logout(){ auth.signOut(); }

// Сохранение результата; если пользователь не вошёл — просто пропускаем
function saveResult(lessonId, score, total){
  const user = auth.currentUser;
  if(!user) return;
  db.collection("results").add({
    uid: user.uid,
    lesson: lessonId,
    score,
    total,
    timestamp: firebase.firestore.FieldValue.serverTimestamp()
  });
}