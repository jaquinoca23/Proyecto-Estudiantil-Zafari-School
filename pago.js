const radios = document.querySelectorAll('input[name="pago"]');
const cantidadCursos = document.getElementById("cantidadCursos");
const numCursos = document.getElementById("numCursos");
const btnAgregar = document.getElementById("btnAgregar");
const totalPendiente = document.getElementById("totalPendiente");
const metodoPago = document.getElementById("metodoPago");
const pagoTarjeta = document.getElementById("pagoTarjeta");
const pagoYape = document.getElementById("pagoYape");
const btnPagar = document.querySelector(".pagar-btn");

const PRECIO_CURSO = 50;
const PRECIO_MATRICULA = 150;
let total = 0;
let detallePago = [];

// Mostrar campo de cantidad si elige curso
radios.forEach((radio) => {
  radio.addEventListener("change", () => {
    if (radio.value === "curso") {
      cantidadCursos.classList.remove("hidden");
    } else {
      cantidadCursos.classList.add("hidden");
      total += PRECIO_MATRICULA;
      detallePago.push("Matrícula - S/150");
      actualizarTotal();
    }
  });
});

// Agregar cursos al total
btnAgregar.addEventListener("click", () => {
  const cantidad = parseInt(numCursos.value);
  if (cantidad > 0) {
    const subtotal = cantidad * PRECIO_CURSO;
    total += subtotal;
    detallePago.push(`${cantidad} curso(s) - S/${subtotal}`);
    actualizarTotal();
  }
});

// Actualiza el total mostrado
function actualizarTotal() {
  totalPendiente.textContent = total.toFixed(2);
}

// Cambiar método de pago
metodoPago.addEventListener("change", () => {
  if (metodoPago.value === "yape") {
    pagoYape.classList.remove("hidden");
    pagoTarjeta.classList.add("hidden");
  } else {
    pagoTarjeta.classList.remove("hidden");
    pagoYape.classList.add("hidden");
  }
});

// Procesar el pago
btnPagar.addEventListener("click", () => {
  if (total <= 0) {
    alert("⚠️ No has seleccionado ningún pago. Por favor elige matrícula o cursos.");
    return;
  }

  const metodo = metodoPago.value === "yape" ? "Yape 💜" : "Tarjeta 💳";
  const resumen = `
✅ Pago realizado correctamente

🧾 Resumen del pago:
${detallePago.join("\n")}

💰 Total pagado: S/${total.toFixed(2)}
💳 Método: ${metodo}

Gracias por tu pago 😄
`;

  alert(resumen);

  // Reiniciar valores
  total = 0;
  detallePago = [];
  totalPendiente.textContent = "0.00";
  numCursos.value = 1;
  radios.forEach((r) => (r.checked = false));
  cantidadCursos.classList.add("hidden");
});
