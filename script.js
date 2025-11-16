import { initializeApp } 
from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";

import { 
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyByYWWXEmzrXi1Z_91m5tgW3YWD0sI4pXI",
    authDomain: "verso-livre.firebaseapp.com",
    projectId: "verso-livre",
    storageBucket: "verso-livre.firebasestorage.app",
    messagingSenderId: "678316533380",
    appId: "1:678316533380:web:bc4e9d3888545237fbc4d1",
    measurementId: "G-ZVRGC02WHB"
};

// Inicializar
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Mostrar mensagens
function msg(texto) {
    document.getElementById("msg").innerText = texto;
}

// LOGIN
document.getElementById("btnLogin").onclick = () => {
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    signInWithEmailAndPassword(auth, email, senha)
        .then(() => {
            window.location.href = "poemas.html";
        })
        .catch((erro) => msg(erro.message));
};

// CADASTRO
document.getElementById("btnCadastro").onclick = () => {
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    createUserWithEmailAndPassword(auth, email, senha)
        .then(() => {
            msg("Conta criada com sucesso! Agora faça login.");
        })
        .catch((erro) => msg(erro.message));
};
