import { initChat, setChatMentor } from "./chat.js";

import { renderMentors } from "./dashboard.js";

import { mentors } from "./mentors.js";

import { renderMentorProfile } from "./profile.js";

// Mentor seleccionado actualmente

let selectedMentor = mentors[0];

// ========================================
// 1. Elementos principales del DOM
// ========================================

const appContent = document.getElementById("app-content");

const sidebar = document.getElementById("sidebar");

const menuToggle = document.getElementById("menu-toggle");


// Pestañas de asesorías

const consultationTabs = document.querySelectorAll(
    "[data-consultation-tab]"
);

const chatPanel = document.getElementById("chat-panel");

const profilePanel = document.getElementById("profile-panel");

// Estado inicial de las pestañas

let activeConsultationTab = "chat";

// Detectar pantallas de escritorio

const consultationDesktopMedia = window.matchMedia(
    "(min-width: 1280px)"
);

// ========================================
// 2. Vistas de la aplicación
// ========================================

const homeView = document.getElementById("home-view");

const chatView = document.getElementById("chat-view");

const aboutView = document.getElementById("about-view");


// ========================================
// 3. Enlaces de navegación
// ========================================

const navLinks = document.querySelectorAll(".nav-link");

// Detectar el tamaño de pantalla

const desktopMedia = window.matchMedia("(min-width: 768px)");

// ========================================
// 4. Definición de rutas y vistas
// ========================================

const views = {

    "/home": homeView,

    "/chat": chatView,

    "/about": aboutView

};


// ========================================
// 5. Mostrar la vista correspondiente
// ========================================

function showView(route) {

    // Comprobar que la ruta exista

    if (!Object.hasOwn(views, route)) {

        route = "/home";

    }

    // Recorrer todas las vistas

    for (const [path, view] of Object.entries(views)) {

        view.hidden = path !== route;

    }

    // Actualizar el menú de navegación

    updateNavigation(route);

}

// Cerrar el menú móvil después de navegar

setMobileMenu(false);

// ========================================
// 6. Actualizar el enlace activo del menú
// ========================================

function updateNavigation(route) {

    for (const link of navLinks) {

        const isActive = link.dataset.route === route;

        if (isActive) {

            link.setAttribute("aria-current", "page");

        } else {

            link.removeAttribute("aria-current");

        }

    }

}


// ========================================
// 7. Navegación mediante History API
// ========================================

function navigateTo(route) {

    // Validar la ruta

    if (!Object.hasOwn(views, route)) {

        route = "/home";

    }

    // Actualizar el historial del navegador

    if (window.location.pathname !== route) {

        window.history.pushState(null, "", route);

    }

    // Mostrar la vista seleccionada

    showView(route);

}


// ========================================
// 8. Configurar eventos de navegación
// ========================================

function setupNavigation() {

    for (const link of navLinks) {

        link.addEventListener("click", function (event) {

            event.preventDefault();

            const route = link.dataset.route;

            navigateTo(route);

            // Cerrar el menú móvil después de navegar

            setMobileMenu(false);

        });

    }

    // Detectar los botones Atrás y Adelante

    window.addEventListener("popstate", function () {

        showView(window.location.pathname);

        setMobileMenu(false);

    });

}

// ========================================
// Menú de navegación responsive
// ========================================

function setMobileMenu(isOpen) {

    const isDesktop = desktopMedia.matches;

    // Mantener el foco accesible al cerrar el menú

    if (!isDesktop && !isOpen &&
        sidebar.contains(document.activeElement)) {

        menuToggle.focus();

    }

    // Mostrar u ocultar los elementos

    menuToggle.hidden = isDesktop;

    sidebar.hidden = !isDesktop && !isOpen;

    // Actualizar accesibilidad

    menuToggle.setAttribute(
        "aria-expanded",
        String(!isDesktop && isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen
            ? "Cerrar menú de navegación"
            : "Abrir menú de navegación"
    );

    // Cambiar el icono

    menuToggle.textContent = isOpen ? "×" : "☰";

}


function setupMobileMenu() {

    // Estado inicial

    setMobileMenu(false);

    // Abrir y cerrar el menú

    menuToggle.addEventListener("click", function () {

        const isOpen =
            menuToggle.getAttribute("aria-expanded") === "true";

        setMobileMenu(!isOpen);

    });

    // Detectar cambios en el tamaño de pantalla

    desktopMedia.addEventListener("change", function () {

        setMobileMenu(false);

    });

    // Cerrar el menú con la tecla Escape

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" &&
            !desktopMedia.matches &&
            !sidebar.hidden) {

            setMobileMenu(false);

            menuToggle.focus();

        }

    });

}

// Selección del mentor

function setupMentorSelection() {

    // 1. Obtener todos los botones de los mentores

    const mentorButtons = document.querySelectorAll(
        ".mentor-button[data-mentor-id]"
    );

    // 2. Recorrer todos los botones

    mentorButtons.forEach(function (button) {

        // 3. Habilitar el botón

        button.disabled = false;

        // 4. Detectar la selección del usuario

        button.addEventListener("click", function () {

            // 5. Obtener el ID del mentor

            const mentorId = button.dataset.mentorId;

            // 6. Buscar el mentor seleccionado

            const mentor = mentors.find(function (item) {

                return item.id === mentorId;

            });

            // 7. Validar que el mentor exista

            if (!mentor) {

                return;

            }

            // 8. Actualizar el mentor seleccionado

            selectedMentor = mentor;

            renderMentorProfile(selectedMentor);

            setChatMentor(selectedMentor);

            console.log(
                "Mentor seleccionado:",
                selectedMentor.name
            );

            // 9. Abrir la vista de asesorías

            navigateTo("/chat");

        });

    });

}

// Mostrar el panel seleccionado

function showConsultationTab(tab) {

    if (tab !== "chat" && tab !== "profile") {
        return;
    }

    activeConsultationTab = tab;

    // Mostrar ambos paneles en escritorio

    if (consultationDesktopMedia.matches) {

        chatPanel.hidden = false;
        profilePanel.hidden = false;

    } else {

        // Mostrar únicamente el panel seleccionado

        chatPanel.hidden = tab !== "chat";
        profilePanel.hidden = tab !== "profile";

    }

    // Actualizar el estado de los botones

    consultationTabs.forEach(function (button) {

        const isActive =
            button.dataset.consultationTab === tab;

        button.setAttribute(
            "aria-pressed",
            String(isActive)
        );

    });

}

// Configurar las pestañas de asesorías

function setupConsultationTabs() {

    if (!chatPanel || !profilePanel) {
        return;
    }

    consultationTabs.forEach(function (button) {

        button.disabled = false;

        button.addEventListener("click", function () {

            showConsultationTab(
                button.dataset.consultationTab
            );

        });

    });

    // Detectar cambios de tamaño de pantalla

    consultationDesktopMedia.addEventListener(
        "change",
        function () {

            showConsultationTab(
                activeConsultationTab
            );

        }
    );

    // Mostrar la pestaña inicial

    showConsultationTab("chat");

}

// ========================================
// 9. Inicialización de la aplicación
// ========================================

function initApp() {

    console.log("Mentor Club iniciado correctamente.");

    console.table({

        appContent: appContent !== null,

        sidebar: sidebar !== null,

        menuToggle: menuToggle !== null,

        homeView: homeView !== null,

        chatView: chatView !== null,

        aboutView: aboutView !== null,

        navLinks: navLinks.length

    });

    // Configurar la navegación

    setupNavigation();
    setupMobileMenu();

    renderMentors();

    setupMentorSelection();
    setupConsultationTabs();

    // Obtener la ruta actual

    const currentRoute = window.location.pathname;

    // Validar la ruta inicial

    if (Object.hasOwn(views, currentRoute)) {

        showView(currentRoute);

    } else {

        window.history.replaceState(null, "", "/home");

        showView("/home");

    }
// Inicializar el chat
initChat();

}


// ========================================
// 10. Ejecutar la aplicación
// ========================================

initApp();
