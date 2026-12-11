// Dashboard dinámico de Mentor Club

import { mentors } from "./mentors.js";

// 1. Crear una tarjeta de mentor

function createMentorCard(mentor) {

    const card = document.createElement("article");

    card.className = "mentor-card";

    // 2. Crear contenedor de logotipos

    const companyLogos = document.createElement("div");

    companyLogos.className = "company-logos";

    mentor.companies.forEach(company => {

        const logo = document.createElement("img");

        logo.src = company.logo;

        logo.alt = company.name;

        logo.className = "company-logo";

        logo.width = 35;

        companyLogos.appendChild(logo);

    });

    // 3. Crear fotografía

    const photo = document.createElement("img");

    photo.src = mentor.image;

    photo.alt = mentor.name;

    photo.className = "mentor-photo";

    photo.width = 120;

    // 4. Crear nombre

    const name = document.createElement("h3");

    name.className = "mentor-name";

    name.textContent = mentor.name;

    // 5. Crear especialidad

    const description = document.createElement("p");

    description.className = "mentor-description";

    description.textContent = mentor.specialty;

    // 6. Crear estado

    const status = document.createElement("p");

    status.className = "mentor-status";

    status.textContent = "Mentor virtual IA";

    // 7. Crear botón

    const button = document.createElement("button");

    button.type = "button";

    button.className = "mentor-button";

    button.dataset.mentorId = mentor.id;

    button.textContent = "Iniciar asesoría";

    button.disabled = true;

    // 8. Construir tarjeta

    card.appendChild(companyLogos);

    card.appendChild(photo);

    card.appendChild(name);

    card.appendChild(description);

    card.appendChild(status);

    card.appendChild(button);

    return card;

}

// 9. Generar el Dashboard

export function renderMentors() {

    const mentorsGrid = document.getElementById(
        "mentors-grid"
    );

    if (!mentorsGrid) {

        return;

    }

    mentorsGrid.replaceChildren();

    mentors.forEach(mentor => {

        const card = createMentorCard(mentor);

        mentorsGrid.appendChild(card);

    });

}