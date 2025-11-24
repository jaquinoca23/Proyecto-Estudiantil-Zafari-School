// quiz.js

// Respuestas correctas (La clave es el nombre de la pregunta, el valor es la opción correcta)
const correctAnswers = {
    question1: 'B', // 1. Phishing
    question2: 'B', // 2. Filtrar el tráfico de red
    question3: 'B', // 3. Integridad
    question4: 'B', // 4. Cifrar los archivos y pedir rescate
    question5: 'B', // 5. Autenticación de Múltiples Factores (MFA)
    question6: 'B', // 6. Hacer que un servicio quede inaccesible
    question7: 'B', // 7. Se replica de forma autónoma a través de una red
    question8: 'C', // 8. HTTPS
    question9: 'C', // 9. Desconocida para el proveedor de software (Zero-Day)
    question10: 'C', // 10. Cifrar el disco o los archivos
    question11: 'C', // 11. Ingeniería social
    question12: 'B', // 12. Los datos enviados pueden ser interceptados
    question13: 'B', // 13. Aplicación de correcciones a un software (Parcheo)
    question14: 'B', // 14. Crear un túnel cifrado (VPN)
    question15: 'B', // 15. Software que parece legítimo, pero contiene código malicioso (Troyano)
    question16: 'B', // 16. Combinación de mayúsculas, minúsculas, números y símbolos
    question17: 'B', // 17. Principio de Mínimo Privilegio
    question18: 'C', // 18. Recolectar información sobre el usuario (Spyware)
    question19: 'B', // 19. Un código de 6 dígitos enviado a tu móvil (OTP)
    question20: 'C'  // 20. Ilegible (texto cifrado o ciphertext)
};

const form = document.getElementById('quizForm');
const totalQuestions = Object.keys(correctAnswers).length;
const resultsContainer = document.getElementById('results');

form.addEventListener('submit', function(event) {
    // Previene el envío estándar del formulario
    event.preventDefault();

    let score = 0;
    
    // 1. Calcular la puntuación
    for (const [questionName, correctValue] of Object.entries(correctAnswers)) {
        const selector = `input[name="${questionName}"]:checked`;
        const selectedOption = form.querySelector(selector);
        
        if (selectedOption && selectedOption.value === correctValue) {
            score++;
        }
    }

    // 2. Mostrar los resultados
    displayResults(score, totalQuestions);
});

function displayResults(score, total) {
    const percentage = Math.round((score / total) * 100);
    const formElement = document.getElementById('quizForm');
    
    // Oculta el formulario y muestra los resultados
    formElement.style.display = 'none';
    resultsContainer.style.display = 'block';

    let message = '';
    let alertClass = '';

    if (percentage >= 80) {
        message = '¡Excelente! Has demostrado un conocimiento sólido en Ciberseguridad.';
        alertClass = 'alert-success';
    } else if (percentage >= 60) {
        message = '¡Buen trabajo! Tienes un entendimiento básico, pero revisa las áreas débiles.';
        alertClass = 'alert-warning';
    } else {
        message = 'Debes repasar los Fundamentos de Ciberseguridad para aprobar el curso.';
        alertClass = 'alert-danger';
    }

    resultsContainer.innerHTML = `
        <div class="alert ${alertClass} text-center" role="alert">
            <h4 class="alert-heading">Resultados del Examen</h4>
            <p class="fs-2 mb-0">${score} / ${total} Correctas</p>
            <p class="fs-1 fw-bold">${percentage}%</p>
            <hr>
            <p class="mb-0">${message}</p>
        </div>
        <div class="d-grid">
            <button class="btn btn-primary" onclick="window.location.reload()">Repetir Examen</button>
        </div>
    `;

    // Desplazarse al inicio de los resultados
    window.scrollTo(0, 0);
}