// ========================================
// MENTOR CLUB - CHAT
// ========================================

// 1. Elementos del DOM

const chatMessages = document.getElementById("chat-messages");

const messageInput = document.getElementById("message-input");

const sendButton = document.getElementById("send-button");

const chatForm = messageInput?.closest("form");

// Botones de preguntas sugeridas

const suggestionButtons = document.querySelectorAll(
    "[data-suggestion]"
);


// 2. Crear mensaje del usuario

function addUserMessage(message) {

    const messageElement = document.createElement("div");

    messageElement.className = "message message-user";


    const messageAuthor = document.createElement("p");

    messageAuthor.className = "message-author";

    messageAuthor.textContent = "Tú";


    const messageText = document.createElement("p");

    messageText.className = "message-text";

    messageText.textContent = message;

    // Construir el mensaje

    messageElement.appendChild(messageAuthor);

    messageElement.appendChild(messageText);

    chatMessages.appendChild(messageElement);

}
// Crear mensaje del mentor

function addMentorMessage(message) {

    const messageElement = document.createElement("div");

    messageElement.className = "message message-mentor";


    // Imagen del mentor

    const messageAvatar = document.createElement("img");

    messageAvatar.src = "../assets/images/mentors/elon-musk.jpg";

    messageAvatar.alt = "";

    messageAvatar.className = "message-avatar";

    messageAvatar.width = 40;


    // Contenedor del mensaje

    const messageContent = document.createElement("div");

    messageContent.className = "message-content";


    // Autor del mensaje

    const messageAuthor = document.createElement("p");

    messageAuthor.className = "message-author";

    messageAuthor.textContent = "Elon Musk · Simulación IA";


    // Texto del mensaje

    const messageText = document.createElement("p");

    messageText.className = "message-text";

    messageText.textContent = message;


    // Construir el mensaje

    messageContent.appendChild(messageAuthor);

    messageContent.appendChild(messageText);

    messageElement.appendChild(messageAvatar);

    messageElement.appendChild(messageContent);

    chatMessages.appendChild(messageElement);

}

// Generar respuesta simulada del mentor

function getSimulatedResponse(message) {

    const normalizedMessage = message.toLowerCase();


    if (normalizedMessage.includes("hola")) {

        return "Hola, bienvenido a Mentor Club. ¿En qué proyecto estás trabajando?";

    }


    if (normalizedMessage.includes("startup")) {

        return "Identifica un problema real y desarrolla una solución que aporte valor a tus clientes.";

    }


    if (normalizedMessage.includes("inversión")) {

        return "Antes de buscar inversión, demuestra que tu solución tiene potencial y que existe un mercado interesado.";

    }
if (normalizedMessage.includes("valido")) {

    return "Construye un producto mínimo viable y preséntalo a clientes potenciales. Utiliza sus comentarios para mejorar tu propuesta.";

}

    return "Interesante. Cuéntame más sobre tu idea y los objetivos que quieres alcanzar.";

}

// 3. Capturar el envío del formulario

function handleMessageSubmit(event) {

    event.preventDefault();


    const message = messageInput.value.trim();


    // Validar que el mensaje no esté vacío

    if (message === "") {

        return;

    }


    // Mostrar el mensaje

    addUserMessage(message);
const response = getSimulatedResponse(message);

addMentorMessage(response);

// Desplazar el historial
scrollToBottom();

    // Limpiar el formulario

    messageInput.value = "";

    messageInput.focus();


    // Desplazar la conversación

    chatMessages.scrollTop = chatMessages.scrollHeight;

}

// Configurar preguntas sugeridas

function setupSuggestions() {

    suggestionButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const suggestion = button.dataset.suggestion;

            messageInput.value = suggestion;

            chatForm.requestSubmit();

        });

    });

}

// Desplazar el historial al último mensaje

function scrollToBottom() {

    chatMessages.scrollTop = chatMessages.scrollHeight;

}
// 4. Inicialización del chat

export function initChat() {

    if (!chatMessages || !messageInput || !sendButton || !chatForm) {

        console.error("No se encontraron los elementos del chat.");

        return;

    }


    // Habilitar el formulario

    messageInput.disabled = false;

    sendButton.disabled = false;

    setupSuggestions();

    // Escuchar el envío del formulario

    chatForm.addEventListener("submit", handleMessageSubmit);


    console.log("Chat de Mentor Club iniciado correctamente.");

}