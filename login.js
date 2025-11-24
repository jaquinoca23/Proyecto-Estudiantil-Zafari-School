document.getElementById("formLogin").addEventListener("submit", function(event) {
    event.preventDefault();

    let usuario = document.getElementById("usuario").value;
    let password = document.getElementById("password").value;

    // Validación simple
    if (usuario === "gonzalo" && password === "1234") {
        // Redirigir a otra página
        window.location.href = "home.html";
    } else {
        document.getElementById("resultado").style.color = "red";
        document.getElementById("resultado").innerText = "❌ Usuario o contraseña incorrectos.";
    }
});