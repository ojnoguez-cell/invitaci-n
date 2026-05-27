const noBtn = document.getElementById("noBtn");

function abrirCarta(){

    document.getElementById("sobre").style.display = "none";

    document.getElementById("carta").style.display = "block";
}

function responder(respuesta){

    document.getElementById("respuesta").innerHTML =
    "Respuesta enviada: " + respuesta;

    alert("Sabía que dirías que sí 😎💖");

    // GUARDAR RESPUESTA
    console.log("Respondió:", respuesta);

    // AQUÍ PUEDES MANDAR A TELEGRAM O DISCORD
}

// BOTÓN NO ESCAPA 😆
noBtn.addEventListener("mouseover", () => {

    const x = Math.random() * 300 - 150;
    const y = Math.random() * 300 - 150;

    noBtn.style.transform =
    `translate(${x}px, ${y}px)`;
});