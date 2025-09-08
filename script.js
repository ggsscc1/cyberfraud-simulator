// script.js
function respuesta(usuarioDijoLegitimo) {
  const resultado = document.getElementById("resultado");

  if (usuarioDijoLegitimo) {
    resultado.innerHTML = "❌ Incorrecto. Este correo es un FRAUDE. Señales: URL sospechosa, urgencia excesiva.";
    resultado.style.color = "red";
  } else {
    resultado.innerHTML = "✅ Correcto. Detectaste el fraude.";
    resultado.style.color = "green";
  }
}
