import { mentors } from "./mentors.js";

import { getMentorHistory } from "./history.js";

// Mentor activo en la conversación

let activeChatMentor = mentors[0];

// ========================================
// MENTOR CLUB - CHAT
// ========================================

// 1. Elementos del DOM

const chatMessages = document.getElementById("chat-messages");

 const chatMentorName = document.getElementById(
    "chat-mentor-name"
);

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


// Aplicar formato de negritas y cursivas

function appendFormattedText(element, text) {

    const parts = text.split(
        /(\*\*[^*]+\*\*|\*[^*]+\*)/g
    );

    parts.forEach(part => {

        if (part.startsWith("**") && part.endsWith("**")) {

            const strong = document.createElement("strong");

            strong.textContent = part.slice(2, -2);

            element.appendChild(strong);

        } else if (part.startsWith("*") && part.endsWith("*")) {

            const emphasis = document.createElement("em");

            emphasis.textContent = part.slice(1, -1);

            element.appendChild(emphasis);

        } else {

            element.appendChild(
                document.createTextNode(part)
            );

        }

    });

}


// Interpretar Markdown básico

function renderMarkdown(container, message) {

    const lines = message.split(/\r?\n/);

    let currentList = null;

    lines.forEach(line => {

        const text = line.trim();

        if (!text) {

    return;

}

        const numbered = text.match(/^\d+\.\s+(.+)/);

        const bullet = text.match(/^[-*]\s+(.+)/);

        if (numbered || bullet) {

            const listType = numbered ? "ol" : "ul";

            if (!currentList ||
                currentList.tagName.toLowerCase() !== listType) {

                currentList = document.createElement(listType);

                container.appendChild(currentList);

            }

            const item = document.createElement("li");

            appendFormattedText(item, (numbered || bullet)[1]);

            currentList.appendChild(item);

        } else {

            currentList = null;

            const heading = text.match(/^#{1,6}\s+(.+)/);

            const element = document.createElement(
                heading ? "h4" : "p"
            );

            appendFormattedText(
                element,
                heading ? heading[1] : text
            );

            container.appendChild(element);

        }

    });

}

// Crear mensaje del mentor

function addMentorMessage(message, analyzing = false) {

    const messageElement = document.createElement("div");

    messageElement.className = "message message-mentor";


    // Imagen del mentor

    const messageAvatar = document.createElement("img");

    messageAvatar.src = activeChatMentor.image;

    messageAvatar.alt = "";

    messageAvatar.className = "message-avatar";

    messageAvatar.width = 40;


    // Contenedor del mensaje

    const messageContent = document.createElement("div");

    messageContent.className = "message-content";


    // Autor del mensaje

    const messageAuthor = document.createElement("p");

    messageAuthor.className = "message-author";

    messageAuthor.textContent =
    `${activeChatMentor.name} · Simulación IA`;


    // Texto del mensaje

const messageText = document.createElement(
    analyzing ? "p" : "div"
);

messageText.className = "message-text";

if (analyzing) {

    messageText.textContent = message;

} else {

    renderMarkdown(messageText, message);

}
// Indicador de análisis del mentor

if (analyzing) {

    messageText.classList.add("message-analyzing");
    messageText.setAttribute("role", "status");

    const dots = document.createElement("span");

    dots.className = "analyzing-dots";
    dots.setAttribute("aria-hidden", "true");

    for (let i = 0; i < 3; i++) {

        dots.appendChild(document.createElement("span"));

    }

    messageText.appendChild(dots);

}

    // Construir el mensaje

    messageContent.appendChild(messageAuthor);

    messageContent.appendChild(messageText);

    messageElement.appendChild(messageAvatar);

    messageElement.appendChild(messageContent);

    chatMessages.appendChild(messageElement);

    return messageElement;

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

// Historial de conversación

// Obtener respuesta real desde Gemini

async function getAIResponse(message, history, mentorId) {

    const response = await fetch("/api/functions", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            message: message,
            mentorId: mentorId,
            history: history.slice(-10).map(item => ({
                role: item.role,
                text: item.text.slice(0, 12000)
            }))
        })

    });

    const data = await response.json();

    if (!response.ok) {

        throw new Error(
            data.error || "Error al obtener la respuesta"
        );

    }

    return data.reply;

}

// 3. Capturar el envío del formulario

// Estado de envío del chat

let isSending = false;


async function handleMessageSubmit(event) {

    event.preventDefault();

    // 1. Evitar envíos duplicados

    if (isSending) {
        return;
    }

    // 2. Obtener y validar el mensaje

    const message = messageInput.value.trim();

    if (message === "") {
        return;
    }

    // 3. Bloquear temporalmente el envío

    isSending = true;

    const mentorId = activeChatMentor.id;

const history = getMentorHistory(mentorId);

    sendButton.disabled = true;

    messageInput.disabled = true;

    suggestionButtons.forEach(button => {
        button.disabled = true;
    });

    // 4. Mostrar inmediatamente el mensaje

    addUserMessage(message);

    // 5. Limpiar el formulario

    messageInput.value = "";

    // 6. Desplazar inmediatamente el historial

    chatMessages.scrollTop = chatMessages.scrollHeight;

    // 7. Indicar que estamos esperando una respuesta

   const analyzingMessage = addMentorMessage("Analizando", true);

scrollToBottom();

    try {

    // Solicitar la respuesta a Gemini

    const response = await getAIResponse(
    message,
    history,
    mentorId
);

    // Eliminar el indicador de análisis

    analyzingMessage.remove();

    // Guardar el intercambio en el historial correspondiente

    history.push(
        { role: "user", text: message },
        { role: "model", text: response }
    );

    // Actualizar solamente la conversación correspondiente

    if (activeChatMentor.id === mentorId) {

        renderConversation();

    }

        } catch (error) {

        analyzingMessage.remove();

        console.error("Error en el chat:", error);

        alert(
            "No fue posible obtener una respuesta. Inténtalo nuevamente."
        );

    } finally {

        // 10. Restablecer el formulario

        isSending = false;

        sendButton.disabled = false;

        messageInput.disabled = false;

        sendButton.textContent = "Enviar";

        suggestionButtons.forEach(button => {
            button.disabled = false;
        });

        messageInput.focus({ preventScroll: true });

    }

}

// ========================================
// Actualizar las preguntas sugeridas
// ========================================

function updateSuggestions(mentor) {

    suggestionButtons.forEach((button, index) => {

        const suggestion = mentor.suggestions[index];

        if (suggestion === undefined) {

            button.hidden = true;

            return;

        }

        button.hidden = false;

        button.textContent = suggestion;

        button.dataset.suggestion = suggestion;

    });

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

// ========================================
// Configurar el mentor activo del chat
// ========================================

// Reconstruir la conversación del mentor activo

function renderConversation() {

    const history = getMentorHistory(activeChatMentor.id);

    chatMessages.replaceChildren();

    addMentorMessage(activeChatMentor.greeting);

    history.forEach(item => {

        if (item.role === "user") {

            addUserMessage(item.text);

        } else if (item.role === "model") {

            addMentorMessage(item.text);

        }

    });

    scrollToBottom();

}


// Configurar el mentor activo del chat

export function setChatMentor(mentor) {

    if (!mentor) {

        return;

    }

    activeChatMentor = mentor;

    if (chatMentorName) {

        chatMentorName.textContent = mentor.name;

    }

    updateSuggestions(mentor);

    renderConversation();

}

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

    // Enviar con Enter y permitir saltos de línea

messageInput.addEventListener("keydown", (event) => {

    if (
        event.key === "Enter" &&
        !event.shiftKey &&
        !event.isComposing
    ) {

        event.preventDefault();

        if (!isSending) {

            chatForm.requestSubmit();

        }

    }

});

// Mostrar el saludo inicial del mentor

setChatMentor(activeChatMentor);

    console.log("Chat de Mentor Club iniciado correctamente.");

}