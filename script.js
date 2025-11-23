// ================================
// PATRIMOINE 229 - JAVASCRIPT
// ================================

// Navigation Mobile
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Fermer le menu mobile au clic sur un lien
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scroll pour les liens d'ancrage
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ================================
// MODULE 1: RECONNAISSANCE D'IMAGE
// ================================

const uploadArea = document.getElementById('uploadArea');
const imageInput = document.getElementById('imageInput');
const cameraBtn = document.getElementById('cameraBtn');
const cameraStream = document.getElementById('cameraStream');
const captureBtn = document.getElementById('captureBtn');
const canvas = document.getElementById('canvas');
const recognitionResult = document.getElementById('recognitionResult');

let stream = null;

// Données simulées des monuments
const monumentsData = {
    'porte-non-retour': {
        name: 'Porte du Non-Retour',
        location: 'Ouidah, Bénin',
        period: '1995 (Commémoratif)',
        description: "La Porte du Non-Retour symbolise le dernier passage des esclaves avant leur déportation vers les Amériques. Ce monument emblématique de 1995 commémore les millions d'Africains arrachés à leur terre. Situé à l'extrémité de la Route de l'Esclave à Ouidah, il représente un lieu de mémoire et de recueillement incontournable pour comprendre l'histoire de la traite négrière au Bénin."
    },
    'palais-abomey': {
        name: 'Palais Royal d\'Abomey',
        location: 'Abomey, Bénin',
        period: '1625-1900',
        description: "Les Palais Royaux d'Abomey sont un ensemble de structures construites par les rois successifs du Dahomey entre 1625 et 1900. Classés au patrimoine mondial de l'UNESCO depuis 1985, ces palais témoignent de la puissance et de l'organisation du royaume du Dahomey. Chaque roi construisait son propre palais, créant ainsi un complexe architectural unique qui abrite aujourd'hui un musée exceptionnel."
    },
    'temple-pythons': {
        name: 'Temple des Pythons',
        location: 'Ouidah, Bénin',
        period: '17ème siècle',
        description: "Le Temple des Pythons de Ouidah est un lieu sacré du culte vaudou où des dizaines de pythons royaux vivent en liberté. Selon la tradition, ces serpents sont considérés comme des divinités et messagers des ancêtres. Les visiteurs peuvent observer et même toucher ces pythons vénérés, symboles de sagesse et de protection dans la culture béninoise. Ce temple reste un haut lieu spirituel et touristique."
    }
};

// Glisser-déposer
if (uploadArea && imageInput) {
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--jaune-soleil)';
        uploadArea.style.background = '#fffef8';
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.borderColor = 'var(--bleu-cotier)';
        uploadArea.style.background = '';
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--bleu-cotier)';
        uploadArea.style.background = '';
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleImageUpload(files[0]);
        }
    });

    imageInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleImageUpload(e.target.files[0]);
        }
    });
}

// Caméra
if (cameraBtn) {
    cameraBtn.addEventListener('click', async () => {
        try {
            stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
            cameraStream.srcObject = stream;
            cameraStream.hidden = false;
            captureBtn.hidden = false;
            cameraBtn.hidden = true;
        } catch (error) {
            alert('Impossible d\'accéder à la caméra. Veuillez vérifier les permissions.');
            console.error('Erreur caméra:', error);
        }
    });
}

if (captureBtn && canvas) {
    captureBtn.addEventListener('click', () => {
        const context = canvas.getContext('2d');
        canvas.width = cameraStream.videoWidth;
        canvas.height = cameraStream.videoHeight;
        context.drawImage(cameraStream, 0, 0);
        
        canvas.toBlob((blob) => {
            handleImageUpload(blob);
        });
        
        // Arrêter le stream
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }
        cameraStream.hidden = true;
        captureBtn.hidden = true;
        cameraBtn.hidden = false;
    });
}

function handleImageUpload(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        // Simulation de reconnaissance IA
        setTimeout(() => {
            // Choisir un monument aléatoire pour la démonstration
            const monumentKeys = Object.keys(monumentsData);
            const randomKey = monumentKeys[Math.floor(Math.random() * monumentKeys.length)];
            displayRecognitionResult(randomKey, e.target.result);
        }, 1500);
    };
    reader.readAsDataURL(file);
}

function displayRecognitionResult(monumentId, imageUrl) {
    const monument = monumentsData[monumentId];
    
    document.getElementById('resultImage').src = imageUrl;
    document.getElementById('monumentName').textContent = monument.name;
    document.getElementById('monumentLocation').textContent = monument.location;
    document.getElementById('monumentPeriod').textContent = monument.period;
    document.getElementById('monumentDescription').textContent = monument.description;
    
    recognitionResult.hidden = false;
    recognitionResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ================================
// MODULE 2: CHATBOT
// ================================

const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
const chatMessages = document.getElementById('chatMessages');

// Réponses du chatbot
const chatbotResponses = {
    'porte du non-retour': "La Porte du Non-Retour est un monument symbolique situé à Ouidah. Elle commémore les millions d'Africains déportés durant la traite négrière. C'était le dernier point que franchissaient les esclaves avant d'être embarqués. Souhaitez-vous en savoir plus sur l'histoire de Ouidah?",
    'palais royal': "Les Palais Royaux d'Abomey sont un patrimoine mondial de l'UNESCO. Ils représentent 12 palais construits par les rois successifs du Dahomey entre 1625 et 1900. Aujourd'hui, ils abritent un musée fascinant avec des trônes, des sculptures et des bas-reliefs. Que voulez-vous savoir de plus?",
    'temple des pythons': "Le Temple des Pythons est un lieu sacré du culte vaudou à Ouidah. Les pythons qui y vivent sont considérés comme sacrés et messagers des ancêtres. Les visiteurs peuvent les observer et même les toucher. Voulez-vous connaître d'autres sites spirituels?",
    'default': "C'est une excellente question! Le Bénin possède un patrimoine culturel extrêmement riche. Je peux vous parler de monuments historiques, de traditions culturelles, ou répondre à des questions spécifiques. Comment puis-je vous aider?"
};

function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;
    
    // Afficher le message de l'utilisateur
    addMessage(message, 'user');
    chatInput.value = '';
    
    // Simuler la réponse du bot
    setTimeout(() => {
        const response = getBotResponse(message);
        addMessage(response, 'bot');
    }, 1000);
}

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.innerHTML = sender === 'bot' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';
    
    const content = document.createElement('div');
    content.className = 'message-content';
    content.innerHTML = `<p>${text}</p>`;
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    for (const [key, response] of Object.entries(chatbotResponses)) {
        if (key !== 'default' && lowerMessage.includes(key)) {
            return response;
        }
    }
    
    return chatbotResponses.default;
}

if (sendBtn) {
    sendBtn.addEventListener('click', sendMessage);
}

if (chatInput) {
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
}

function askQuestion(question) {
    chatInput.value = question;
    sendMessage();
    document.getElementById('chatbot').scrollIntoView({ behavior: 'smooth' });
}

function openChatbot() {
    document.getElementById('chatbot').scrollIntoView({ behavior: 'smooth' });
    chatInput.focus();
}

// ================================
// MODULE 3: QUIZ
// ================================

const quizData = {
    general: [
        {
            question: "Quelle est la capitale administrative du Bénin?",
            answers: ["Cotonou", "Porto-Novo", "Abomey", "Parakou"],
            correct: 1
        },
        {
            question: "En quelle année le Bénin a-t-il obtenu son indépendance?",
            answers: ["1958", "1960", "1962", "1965"],
            correct: 1
        },
        {
            question: "Quel est le nom historique du Bénin?",
            answers: ["Congo", "Dahomey", "Guinée", "Togo"],
            correct: 1
        },
        {
            question: "Quelle religion traditionnelle est originaire du Bénin?",
            answers: ["Vaudou", "Christianisme", "Islam", "Bouddhisme"],
            correct: 0
        },
        {
            question: "Quel roi a fait la grandeur du royaume du Dahomey?",
            answers: ["Béhanzin", "Glélé", "Guézo", "Tous ces rois"],
            correct: 3
        }
    ],
    monuments: [
        {
            question: "Où se trouve la Porte du Non-Retour?",
            answers: ["Cotonou", "Ouidah", "Abomey", "Natitingou"],
            correct: 1
        },
        {
            question: "Les Palais Royaux d'Abomey sont classés par l'UNESCO depuis?",
            answers: ["1975", "1985", "1995", "2005"],
            correct: 1
        },
        {
            question: "Quel animal sacré vit dans le Temple de Ouidah?",
            answers: ["Crocodiles", "Pythons", "Lions", "Éléphants"],
            correct: 1
        },
        {
            question: "Combien de palais composent le site d'Abomey?",
            answers: ["5", "8", "12", "15"],
            correct: 2
        },
        {
            question: "Quel parc national est le plus célèbre du Bénin?",
            answers: ["Pendjari", "W", "Comoe", "Taï"],
            correct: 0
        }
    ],
    history: [
        {
            question: "Quelle était la principale activité du royaume du Dahomey?",
            answers: ["Agriculture", "Pêche", "Commerce d'esclaves", "Métallurgie"],
            correct: 2
        },
        {
            question: "Quel roi a résisté à la colonisation française?",
            answers: ["Béhanzin", "Glélé", "Guézo", "Agoli-agbo"],
            correct: 0
        },
        {
            question: "Quelle était la capitale du royaume du Dahomey?",
            answers: ["Porto-Novo", "Cotonou", "Abomey", "Ouidah"],
            correct: 2
        },
        {
            question: "Les Amazones du Dahomey étaient:",
            answers: ["Des prêtresses", "Des guerrières", "Des artistes", "Des commerçantes"],
            correct: 1
        },
        {
            question: "Quel port était le principal lieu de déportation des esclaves?",
            answers: ["Cotonou", "Porto-Novo", "Ouidah", "Grand-Popo"],
            correct: 2
        }
    ]
};

let currentQuiz = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedTheme = '';

function startQuiz(theme) {
    selectedTheme = theme;
    currentQuiz = [...quizData[theme]];
    currentQuestionIndex = 0;
    score = 0;
    
    document.getElementById('quizStart').hidden = true;
    document.getElementById('quizGame').hidden = false;
    document.getElementById('quizResults').hidden = true;
    
    showQuestion();
}

function showQuestion() {
    const question = currentQuiz[currentQuestionIndex];
    
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    document.getElementById('totalQuestions').textContent = currentQuiz.length;
    document.getElementById('questionText').textContent = question.question;
    document.getElementById('scoreDisplay').textContent = score;
    
    const progress = ((currentQuestionIndex + 1) / currentQuiz.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    
    const answersContainer = document.getElementById('answersContainer');
    answersContainer.innerHTML = '';
    
    question.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer;
        btn.onclick = () => checkAnswer(index);
        answersContainer.appendChild(btn);
    });
}

function checkAnswer(selectedIndex) {
    const question = currentQuiz[currentQuestionIndex];
    const buttons = document.querySelectorAll('.answer-btn');
    
    buttons.forEach(btn => btn.classList.add('disabled'));
    
    if (selectedIndex === question.correct) {
        buttons[selectedIndex].classList.add('correct');
        score += 10;
        showFeedback(true, "Excellente réponse! 🎉");
    } else {
        buttons[selectedIndex].classList.add('incorrect');
        buttons[question.correct].classList.add('correct');
        showFeedback(false, "Dommage! La bonne réponse était: " + question.answers[question.correct]);
    }
}

function showFeedback(isCorrect, message) {
    const feedback = document.getElementById('quizFeedback');
    const icon = document.getElementById('feedbackIcon');
    const title = document.getElementById('feedbackTitle');
    const text = document.getElementById('feedbackText');
    
    icon.className = 'feedback-icon ' + (isCorrect ? 'correct fas fa-check-circle' : 'incorrect fas fa-times-circle');
    title.textContent = isCorrect ? 'Correct!' : 'Incorrect';
    text.textContent = message;
    
    feedback.hidden = false;
}

function nextQuestion() {
    document.getElementById('quizFeedback').hidden = true;
    currentQuestionIndex++;
    
    if (currentQuestionIndex < currentQuiz.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    document.getElementById('quizGame').hidden = true;
    document.getElementById('quizResults').hidden = false;
    
    const maxScore = currentQuiz.length * 10;
    document.getElementById('finalScore').textContent = score;
    document.getElementById('maxScore').textContent = maxScore;
    
    const percentage = (score / maxScore) * 100;
    let message = '';
    
    if (percentage >= 80) {
        message = "Félicitations! Vous êtes un véritable expert du patrimoine béninois! 🏆";
    } else if (percentage >= 60) {
        message = "Très bien! Vous avez une bonne connaissance de notre culture. 👏";
    } else if (percentage >= 40) {
        message = "Pas mal! Continuez à explorer notre patrimoine pour en apprendre davantage. 📚";
    } else {
        message = "Il reste beaucoup à découvrir! N'hésitez pas à refaire le quiz. 💪";
    }
    
    document.getElementById('resultsMessage').textContent = message;
}

function restartQuiz() {
    document.getElementById('quizResults').hidden = true;
    document.getElementById('quizStart').hidden = false;
}

function goToCompetition() {
    document.getElementById('competition').scrollIntoView({ behavior: 'smooth' });
}

function showQuiz() {
    document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' });
}

// ================================
// MODULE 4: COMPÉTITION
// ================================

const registrationForm = document.getElementById('registrationForm');

if (registrationForm) {
    registrationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('regName').value;
        const email = document.getElementById('regEmail').value;
        
        // Simuler l'envoi
        alert(`Inscription réussie!\n\nBienvenue ${name}!\nVous recevrez un email de confirmation à ${email} avec votre code d'accès pour la compétition.\n\nBonne chance! 🏆`);
        
        registrationForm.reset();
    });
}

// ================================
// MODULE 5: SIGNALEMENT
// ================================

const signalementForm = document.getElementById('signalementForm');
const photoUploadZone = document.getElementById('photoUploadZone');
const sigPhoto = document.getElementById('sigPhoto');
const photoPreview = document.getElementById('photoPreview');
const getLocationBtn = document.getElementById('getLocationBtn');

// Upload photo
if (photoUploadZone && sigPhoto) {
    photoUploadZone.addEventListener('click', () => {
        sigPhoto.click();
    });
    
    sigPhoto.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = (e) => {
                photoPreview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
                photoPreview.hidden = false;
            };
            reader.readAsDataURL(file);
        }
    });
}

// Géolocalisation
if (getLocationBtn) {
    getLocationBtn.addEventListener('click', () => {
        if (navigator.geolocation) {
            getLocationBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Localisation...';
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const lat = position.coords.latitude.toFixed(6);
                    const lon = position.coords.longitude.toFixed(6);
                    document.getElementById('sigLocation').value = `${lat}, ${lon}`;
                    getLocationBtn.innerHTML = '<i class="fas fa-check"></i> Position Obtenue';
                    setTimeout(() => {
                        getLocationBtn.innerHTML = '<i class="fas fa-crosshairs"></i> Ma Position';
                    }, 2000);
                },
                (error) => {
                    alert('Impossible d\'obtenir votre position. Veuillez l\'entrer manuellement.');
                    getLocationBtn.innerHTML = '<i class="fas fa-crosshairs"></i> Ma Position';
                }
            );
        } else {
            alert('La géolocalisation n\'est pas supportée par votre navigateur.');
        }
    });
}

// Soumission du formulaire
if (signalementForm) {
    signalementForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Générer un numéro de référence
        const referenceNumber = 'REF-' + Date.now().toString().slice(-8);
        document.getElementById('referenceNumber').textContent = referenceNumber;
        
        // Afficher le succès
        signalementForm.hidden = true;
        document.getElementById('signalementSuccess').hidden = false;
        
        // Scroll vers le message de succès
        document.getElementById('signalementSuccess').scrollIntoView({ behavior: 'smooth' });
    });
}

function resetSignalement() {
    signalementForm.reset();
    photoPreview.hidden = true;
    photoPreview.innerHTML = '';
    signalementForm.hidden = false;
    document.getElementById('signalementSuccess').hidden = true;
    document.getElementById('signalement').scrollIntoView({ behavior: 'smooth' });
}

function showSignalement() {
    document.getElementById('signalement').scrollIntoView({ behavior: 'smooth' });
}

// ================================
// UTILITAIRES
// ================================

// Observer pour les animations au scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Appliquer aux sections
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

console.log('Patrimoine 229 - Système initialisé avec succès! 🎉');