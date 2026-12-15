const pantalla = document.getElementById("pantalla");
const botones = document.querySelectorAll(".numero, .operador");
const botonLimpiar = document.getElementById("limpiar");
const botonIgual = document.getElementById("igual");

botones.forEach((boton) => {
    boton.addEventListener("click", () => {
        pantalla.value += boton.textContent;
    });
});

botonLimpiar.addEventListener("click", () => {
    pantalla.value = "";
});

botonIgual.addEventListener("click", async () => {
    try {
        const respuesta = await fetch("/calcular", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ expresion: pantalla.value }),
        });
        const datos = await respuesta.json();
        pantalla.value = datos.resultado;
    } catch (error) {
        pantalla.value = "Error";
    }
});