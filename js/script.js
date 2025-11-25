// ======= BANCO DE PREGUNTAS =======
const questionPool = [
    // --- TEXTO ---
    {
      id: 1, type: 'text', category: "Prevención",
      question: "¿Cuál es la estrategia más saludable si te presionan para beber?",
      options: [
        { text: "Mentir y esconderte", correct: false },
        { text: "Beber poco", correct: false },
        { text: "Proponer otro plan o decir 'paso'", correct: true },
        { text: "Beber rápido", correct: false }
      ],
      explanation: "Decir 'no' o cambiar el plan demuestra que tienes el control de tu vida.",
      info: "El cerebro adolescente es 40% más sensible al daño por alcohol que el de un adulto.",
      tip: "Practica tu respuesta frente al espejo: 'No gracias, hoy paso'.",
      tipImage: "imgsconsejos/no_presion.jpg"
    },
    {
      id: 2, type: 'text', category: "Salud Mental",
      question: "¿Señal de alerta para pedir ayuda profesional?",
      options: [
        { text: "Un mal día", correct: false },
        { text: "Aislarse y dejar de disfrutar todo", correct: true },
        { text: "Enojarse al perder", correct: false },
        { text: "Comer pizza", correct: false }
      ],
      explanation: "La anhedonia (no sentir placer) es un síntoma clínico importante.",
      info: "La depresión afecta no solo el humor, sino también el sueño y el apetito.",
      tip: "Pregúntale a ese amigo: 'Te noto apagado, ¿quieres platicar?'",
      tipImage: "imgsconsejos/pedir_ayuda.jpg"
    },
    {
      id: 3, type: 'text', category: "Riesgos",
      question: "¿Por qué las sustancias afectan más a adolescentes?",
      options: [
        { text: "Tienen menos dinero", correct: false },
        { text: "Afecta igual", correct: false },
        { text: "Su cerebro aún se está desarrollando", correct: true },
        { text: "Son aburridos", correct: false }
      ],
      explanation: "Las sustancias alteran el desarrollo del lóbulo frontal (toma de decisiones).",
      info: "El cerebro humano no termina de madurar completamente hasta los 25 años.",
      tip: "Protege tu cerebro, es el único hardware que tendrás para toda la vida.",
      tipImage: "imgsconsejos/cerebro.png"
    },
    {
      id: 4, type: 'text', category: "Autocuidado",
      question: "El estrés te rebasa. ¿Qué acción inmediata ayuda?",
      options: [
        { text: "Bebidas energéticas", correct: false },
        { text: "Respiración profunda (4-7-8)", correct: true },
        { text: "Gritar", correct: false },
        { text: "Ignorarlo", correct: false }
      ],
      explanation: "La respiración lenta activa el sistema nervioso parasimpático (calma).",
      info: "El estrés crónico libera cortisol, lo cual puede bloquear tu memoria.",
      tip: "Prueba la técnica: Inhala en 4s, retén 7s y exhala en 8s.",
      tipImage: "imgsconsejos/respirar.jpg"
    },
    {
      id: 5, type: 'text', category: "Mitos",
      question: "¿Qué es la tolerancia a una droga?",
      options: [
        { text: "Respeto", correct: false },
        { text: "Necesitar más dosis para sentir lo mismo", correct: true },
        { text: "Inmunidad", correct: false },
        { text: "Alergia", correct: false }
      ],
      explanation: "La tolerancia es el camino directo a la adicción y sobredosis.",
      info: "El cuerpo se vuelve 'insensible' a la sustancia, pidiendo más cada vez.",
      tip: "Nunca intentes seguir el ritmo de consumo de otros.",
      tipImage: "imgsconsejos/datos_ciencia.jpg"
    },

    // --- VERDADERO / FALSO ---
    {
      id: 6, type: 'boolean', category: "Mitos",
      question: "Verdadero o Falso: 'La marihuana es natural, por lo tanto no daña'.",
      options: [
        { text: "Verdadero", correct: false },
        { text: "Falso", correct: true }
      ],
      explanation: "El veneno también es natural. Natural no significa seguro.",
      info: "El consumo temprano afecta el coeficiente intelectual permanentemente.",
      tip: "No te dejes engañar por el marketing de 'lo natural'.",
      tipImage: "imgsconsejos/datos_ciencia.jpg"
    },
    {
      id: 7, type: 'boolean', category: "Salud Mental",
      question: "Verdadero o Falso: 'Ir al psicólogo es solo para locos'.",
      options: [
        { text: "Verdadero", correct: false },
        { text: "Falso", correct: true }
      ],
      explanation: "Es para quien quiere mejorar su vida.",
      info: "La terapia es entrenamiento para fortalecer tu mente.",
      tip: "Pedir ayuda es un signo de inteligencia y valentía.",
      tipImage: "imgsconsejos/terapia.jpg"
    },
    {
      id: 8, type: 'boolean', category: "Bienestar",
      question: "Verdadero o Falso: 'Dormir bien previene el consumo de drogas'.",
      options: [
        { text: "Verdadero", correct: true },
        { text: "Falso", correct: false }
      ],
      explanation: "El sueño regula impulsos y emociones.",
      info: "Al dormir, el cerebro limpia toxinas acumuladas en el día.",
      tip: "Intenta dormir 8 horas para recargar tu batería mental.",
      tipImage: "imgsconsejos/dormir_bien.jpg"
    },
    {
      id: 9, type: 'boolean', category: "Alcohol",
      question: "Verdadero o Falso: 'El café baja la borrachera al instante'.",
      options: [
        { text: "Verdadero", correct: false },
        { text: "Falso", correct: true }
      ],
      explanation: "Solo el tiempo elimina el alcohol de la sangre.",
      info: "El hígado tarda una hora en procesar una sola bebida.",
      tip: "Toma agua entre copas para mantenerte hidratado.",
      tipImage: "imgsconsejos/tomar_agua.jpg"
    },
    {
      id: 10, type: 'boolean', category: "Ayuda",
      question: "Verdadero o Falso: 'Si alguien se desmaya por alcohol, déjalo dormir'.",
      options: [
        { text: "Verdadero", correct: false },
        { text: "Falso", correct: true }
      ],
      explanation: "Podría ahogarse o tener congestión alcohólica.",
      info: "La intoxicación severa puede detener la respiración.",
      tip: "Llama a emergencias y colócalo de lado (posición de seguridad).",
      tipImage: "imgsconsejos/emergencia.jpg"
    },

    // --- IMÁGENES (Las opciones usan carpeta 'imagenes/', los tips 'imgsconsejos/') ---
    {
       id: 11, type: 'image', category: "Estilo de Vida",
       question: "Actividad que libera dopamina saludable:",
       options: [
         { img: "imagenes/deporte.jpg", correct: true }, 
         { img: "imagenes/vapeando.jpg", correct: false },
         { img: "imagenes/influencer.jpg", correct: false },
         { img: "imagenes/comida_chatarra.jpg", correct: false }
       ],
       explanation: "El deporte genera endorfinas reales y duraderas.",
       info: "Tu cerebro te recompensa naturalmente cuando haces cosas sanas.",
       tip: "Encuentra una actividad física que disfrutes.",
       tipImage: "imgsconsejos/deporte_feliz.jpg"
    },
    {
       id: 12, type: 'image', category: "Nutrición",
       question: "Alimentos que ayudan a tu cerebro:",
       options: [
         { img: "imagenes/refresco.jpg", correct: false },
         { img: "imagenes/frutas_verduras.jpg", correct: true },
         { img: "imagenes/dulces.jpg", correct: false },
         { img: "imagenes/alcohol.jpg", correct: false }
       ],
       explanation: "Vitaminas y minerales son combustible premium.",
       info: "El intestino produce el 90% de la serotonina (felicidad).",
       tip: "Come colores: frutas y verduras variadas.",
       tipImage: "imgsconsejos/comer_sano.jpg"
    },
    {
       id: 13, type: 'image', category: "Ayuda",
       question: "Figura de apoyo profesional adecuada:",
       options: [
         { img: "imagenes/influencer.jpg", correct: false },
         { img: "imagenes/dealer.jpg", correct: false },
         { img: "imagenes/psicologo.jpg", correct: true },
         { img: "imagenes/fiesta.jpg", correct: false }
       ],
       explanation: "Los psicólogos estudian la mente científicamente.",
       info: "Pedir ayuda no es debilidad, es inteligencia.",
       tip: "Acércate a los profesionales de tu centro de salud.",
       tipImage: "imgsconsejos/acudir_profesional.jpg"
    },
    {
       id: 14, type: 'image', category: "Consecuencias",
       question: "Pulmones sanos:",
       options: [
         { img: "imagenes/pulmon_sano.jpg", correct: true },
         { img: "imagenes/pulmon_enfermo.jpg", correct: false },
         { img: "imagenes/radiografia_vape.jpg", correct: false },
         { img: "imagenes/tos_sangre.jpg", correct: false }
       ],
       explanation: "Tus pulmones están hechos para aire, no humo.",
       info: "El daño pulmonar reduce tu capacidad física.",
       tip: "Cuida tus pulmones, son vitales para vivir.",
       tipImage: "imgsconsejos/pulmones_sanos.jpg"
    },
    {
       id: 15, type: 'image', category: "Vínculos",
       question: "Amistad constructiva:",
       options: [
         { img: "imagenes/amigos_estudiando.jpg", correct: true },
         { img: "imagenes/peleando.jpg", correct: false },
         { img: "imagenes/presion_grupo.jpg", correct: false },
         { img: "imagenes/bullying.jpg", correct: false }
       ],
       explanation: "Los amigos verdaderos suman, no restan.",
       info: "Somos el promedio de las personas con las que convivimos.",
       tip: "Rodéate de amigos que te respeten.",
       tipImage: "imgsconsejos/buenos_amigos.jpg"
    }
];

// --- VARIABLES DE ESTADO ---
let questions = [];
let userHistory = [];
let currentIndex = 0;
let score = 0;
let categoryScores = { "Prevención": 0, "Salud Mental": 0, "Estilo de Vida": 0, "Mitos": 0, "General": 0 };

// --- ELEMENTOS DOM ---
const screens = {
    loading: document.getElementById('loading-screen'),
    start: document.getElementById('start-screen'),
    info: document.getElementById('step-info'),
    question: document.getElementById('step-question'),
    feedback: document.getElementById('step-feedback'),
    tip: document.getElementById('step-tip'),
    end: document.getElementById('end-screen'),
    review: document.getElementById('review-screen')
};

const globalProgress = document.getElementById('global-progress');
const qCurrentDisplay = document.getElementById('q-current-display');
const qTotalDisplay = document.getElementById('q-total-display');
const effectsContainer = document.getElementById('effects-container');

const btnStart = document.getElementById('btn-start-game');
const btnInfoNext = document.getElementById('btn-info-next');
const btnFeedbackNext = document.getElementById('btn-feedback-next');
const btnTipNext = document.getElementById('btn-tip-next');
const btnRestart = document.getElementById('btn-restart');
const btnHome = document.getElementById('btn-home');
const btnReview = document.getElementById('btn-review');
const btnBackScore = document.getElementById('btn-back-score');

// --- INICIALIZACIÓN ---
function init() {
    setTimeout(() => {
        screens.loading.classList.add('hidden');
        goHome();
    }, 2000);
}

function goHome() {
    hideAllScreens();
    screens.start.classList.remove('hidden');
    screens.start.classList.add('flex');
    globalProgress.style.width = '0%';
    qCurrentDisplay.innerText = '1';
}

function startGame() {
    score = 0;
    currentIndex = 0;
    userHistory = [];
    for (let k in categoryScores) categoryScores[k] = 0;
    
    // Usar TODAS las preguntas barajadas
    questions = shuffleArray([...questionPool]); 
    
    qTotalDisplay.innerText = questions.length;
    
    hideAllScreens();
    showInfoStep();
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function hideAllScreens() {
    Object.values(screens).forEach(el => {
        el.classList.add('hidden');
        el.classList.remove('flex');
    });
}

function updateProgress() {
    const pct = ((currentIndex) / questions.length) * 100;
    globalProgress.style.width = `${pct}%`;
    qCurrentDisplay.innerText = currentIndex + 1;
}

// --- PASO 1: INFORMACIÓN ---
function showInfoStep() {
    hideAllScreens();
    const q = questions[currentIndex];
    document.getElementById('info-text').innerText = q.info || "Dato curioso cargando...";
    screens.info.classList.remove('hidden');
    screens.info.classList.add('flex');
    updateProgress();
}

// --- PASO 2: PREGUNTA ---
function showQuestionStep() {
    hideAllScreens();
    const q = questions[currentIndex];
    
    document.getElementById('q-category').innerText = q.category || "General";
    document.getElementById('q-text').innerText = q.question;
    
    const container = document.getElementById('options-container');
    container.innerHTML = '';
    container.className = q.type === 'image' ? 'grid-images' : 'flex flex-col gap-3';

    q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        if (q.type === 'image') {
            btn.className = 'option-image-btn shadow-sm';
            // Si la imagen falla, usa un fallback de la carpeta 'imagenes/'
            btn.innerHTML = `<img src="${opt.img}" alt="Opción" onerror="this.src='imagenes/psicologo.jpg'">`;
        } else {
            btn.className = 'option-btn shadow-sm group';
            btn.innerHTML = `
                <span class="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 font-bold flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">${String.fromCharCode(65+idx)}</span>
                <span class="font-medium text-gray-700 text-left flex-1">${opt.text}</span>
            `;
        }
        btn.onclick = () => handleAnswer(opt);
        container.appendChild(btn);
    });

    screens.question.classList.remove('hidden');
    screens.question.classList.add('flex');
}

function handleAnswer(selectedOpt) {
    const q = questions[currentIndex];
    
    // Guardar historial
    userHistory.push({
        question: q.question,
        userAnswerText: selectedOpt.text || (q.type === 'image' ? "Imagen seleccionada" : "Opción"),
        correctAnswerText: q.options.find(o => o.correct).text || (q.type === 'image' ? "Imagen correcta" : "Opción correcta"),
        isCorrect: selectedOpt.correct,
        explanation: q.explanation
    });

    if (selectedOpt.correct) {
        score++;
        const cat = categoryScores[q.category] !== undefined ? q.category : "General";
        categoryScores[cat]++;
        triggerSideSuccessAnimation(); // Animación partículas moradas
    }
    showFeedbackStep(selectedOpt.correct, q.explanation);
}

// --- PASO 3: FEEDBACK ---
function showFeedbackStep(isCorrect, explanation) {
    hideAllScreens();
    const iconContainer = document.getElementById('fb-icon-container');
    const title = document.getElementById('fb-title');
    const text = document.getElementById('fb-text');
    
    if (isCorrect) {
        iconContainer.className = "w-20 h-20 rounded-full flex items-center justify-center mb-4 text-white shadow-lg bg-green-500";
        iconContainer.innerHTML = `<svg class="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>`;
        title.innerText = "¡Correcto!";
        title.className = "text-2xl font-bold mb-2 title-font text-green-600";
    } else {
        iconContainer.className = "w-20 h-20 rounded-full flex items-center justify-center mb-4 text-white shadow-lg bg-red-500";
        iconContainer.innerHTML = `<svg class="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M6 18L18 6M6 6l12 12"/></svg>`;
        title.innerText = "Respuesta Incorrecta";
        title.className = "text-2xl font-bold mb-2 title-font text-red-600";
    }
    text.innerText = explanation;
    screens.feedback.classList.remove('hidden');
    screens.feedback.classList.add('flex');
}

// --- PASO 4: CONSEJO ---
function showTipStep() {
    hideAllScreens();
    const q = questions[currentIndex];
    document.getElementById('tip-text').innerText = q.tip || "Consejo no disponible.";
    
    const img = document.getElementById('tip-image');
    // Busca en 'imgsconsejos/', fallback a 'default.jpg'
    img.src = q.tipImage || "imgsconsejos/default.jpg"; 
    
    screens.tip.classList.remove('hidden');
    screens.tip.classList.add('flex');
}

function nextLevel() {
    currentIndex++;
    if (currentIndex < questions.length) {
        showInfoStep();
    } else {
        showEndScreen();
    }
}

// --- PANTALLA FINAL ---
function showEndScreen() {
    hideAllScreens();
    globalProgress.style.width = '100%';
    
    const endMsg = document.getElementById('end-message');
    const improveText = document.getElementById('improvement-text');
    
    const pct = (score / questions.length) * 100;
    if (pct === 100) endMsg.innerText = "¡Experto! Sabes cuidarte muy bien.";
    else if (pct >= 60) endMsg.innerText = "¡Bien hecho! Tienes buenas bases.";
    else endMsg.innerText = "Sigue aprendiendo, tu salud es lo primero.";

    // Análisis de mejora
    let lowestCat = "";
    let minVal = 999;
    for (let [cat, val] of Object.entries(categoryScores)) {
        if (val < minVal) { minVal = val; lowestCat = cat; }
    }
    improveText.innerText = `Te sugerimos fortalecer el tema de "${lowestCat}". ¡La información te protege!`;

    screens.end.classList.remove('hidden');
    screens.end.classList.add('flex');
    
    setTimeout(renderChart, 100);
}

// --- HISTORIAL (REVIEW) ---
function showReviewScreen() {
    hideAllScreens();
    const listContainer = document.getElementById('review-list');
    listContainer.innerHTML = '';

    userHistory.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = "bg-white border border-gray-100 rounded-xl p-4 shadow-sm";
        const statusColor = item.isCorrect ? "text-green-600" : "text-red-600";
        const icon = item.isCorrect ? "✓ Correcto" : "✕ Incorrecto";
        
        let answerDetail = "";
        if (!item.isCorrect) {
             answerDetail = `<div class="text-xs text-gray-500 mt-1">Respuesta correcta: <span class="font-bold text-green-700">${item.correctAnswerText}</span></div>`;
        }

        div.classList.add(item.isCorrect ? "border-l-4" : "border-l-4");
        // Color de borde manual
        div.style.borderLeftColor = item.isCorrect ? "#4ade80" : "#f87171";

        div.innerHTML = `
            <div class="flex justify-between items-start mb-1">
                <span class="text-xs font-bold text-gray-400">Pregunta ${index + 1}</span>
                <span class="text-xs font-bold ${statusColor}">${icon}</span>
            </div>
            <h4 class="font-bold text-gray-800 text-sm mb-2">${item.question}</h4>
            <div class="bg-gray-50 p-2 rounded text-xs text-gray-600 mb-2">
                <strong>Justificación:</strong> ${item.explanation}
            </div>
            ${answerDetail}
        `;
        listContainer.appendChild(div);
    });

    screens.review.classList.remove('hidden');
    screens.review.classList.add('flex');
}

function backToScore() {
    hideAllScreens();
    screens.end.classList.remove('hidden');
    screens.end.classList.add('flex');
}

// --- GRÁFICA ---
let myChart = null;
function renderChart() {
    const canvas = document.getElementById('scoreChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    if (myChart) myChart.destroy();

    myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: Object.keys(categoryScores).filter(k => k !== "General"),
            datasets: [{
                label: 'Aciertos',
                data: Object.values(categoryScores).filter((_, i) => Object.keys(categoryScores)[i] !== "General"),
                backgroundColor: ['#8b5cf6', '#a78bfa', '#c4b5fd', '#7c3aed'], // Tonos morados
                borderWidth: 0,
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
        }
    });
}

// --- ANIMACIÓN DE ÉXITO (Partículas Moradas) ---
function triggerSideSuccessAnimation() {
    const colors = ['#8b5cf6', '#a78bfa', '#c4b5fd', '#7c3aed', '#6d28d9']; 
    const shapes = ['circle', 'square']; 
    const countPerSide = 8; 

    const spawnSideParticles = (side) => {
        for (let i = 0; i < countPerSide; i++) {
            const p = document.createElement('div');
            p.classList.add('success-particle');
            
            const size = Math.random() * 14 + 10;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const shape = shapes[Math.floor(Math.random() * shapes.length)];
            
            p.style.width = `${size}px`;
            p.style.height = `${size}px`;
            p.style.backgroundColor = color;
            p.style.position = 'absolute';
            p.style.bottom = '0px';
            p.style.opacity = '0';
            p.style.borderRadius = shape === 'circle' ? '50%' : '20%';
            p.style.boxShadow = `0 0 6px ${color}`;
            
            const randomXOffset = Math.random() * 15 + 5; 
            if (side === 'left') p.style.left = `${randomXOffset}%`;
            else p.style.right = `${randomXOffset}%`;

            const tx = (Math.random() - 0.5) * 120; 
            p.style.setProperty('--tx', `${tx}px`);
            
            const duration = 1.8 + Math.random(); 
            p.style.animation = `floatUpFade ${duration}s ease-out forwards`;

            effectsContainer.appendChild(p);
            setTimeout(() => { p.remove(); }, duration * 1000);
        }
    };

    spawnSideParticles('left');
    spawnSideParticles('right');
}

// Listeners
btnStart.addEventListener('click', startGame);
btnInfoNext.addEventListener('click', showQuestionStep);
btnFeedbackNext.addEventListener('click', showTipStep);
btnTipNext.addEventListener('click', nextLevel);
btnRestart.addEventListener('click', startGame);
btnHome.addEventListener('click', goHome);
btnReview.addEventListener('click', showReviewScreen);
btnBackScore.addEventListener('click', backToScore);

// Inicio
init();