
// ========================================
// Perfil dinámico de los mentores
// ========================================

export function renderMentorProfile(mentor) {

    // 1. Obtener los elementos del DOM

    const profileName = document.getElementById(
        "profile-mentor-name"
    );

    const profilePhoto = document.querySelector(
        ".profile-photo"
    );

    const profileDescription = document.getElementById(
        "profile-description"
    );

    const profileSpecialties = document.getElementById(
        "profile-specialties"
    );

    const profileCompanies = document.getElementById(
        "profile-companies"
    );

    const stockPanel = document.getElementById(
        "stock-panel"
    );


    // 2. Actualizar nombre

    profileName.textContent = mentor.name;


    // 3. Actualizar fotografía

    profilePhoto.src =
        `/assets/images/mentors/${mentor.id}.jpg`;

    profilePhoto.alt = mentor.name;


    // 4. Actualizar descripción

    profileDescription.textContent =
        mentor.description ?? mentor.specialty;


    // 5. Eliminar especialidades anteriores

    profileSpecialties.replaceChildren();


    // 6. Generar especialidades dinámicamente

    mentor.tags.forEach(tag => {

        const specialty = document.createElement("li");

        specialty.className = "specialty-tag";

        specialty.textContent = tag;

        profileSpecialties.appendChild(specialty);

    });


    // 7. Eliminar empresas anteriores

    profileCompanies.replaceChildren();


    // 8. Generar empresas dinámicamente

    mentor.companies.forEach(company => {

        const companyItem = document.createElement("div");

        companyItem.className = "company-item";

        const companyLogo = document.createElement("img");

        companyLogo.src = company.logo;

        companyLogo.alt = company.name;

        companyLogo.width = 60;

        const companyName = document.createElement("p");

        companyName.textContent = company.name;

        companyItem.appendChild(companyLogo);

        companyItem.appendChild(companyName);

        profileCompanies.appendChild(companyItem);

    });


    // 9. Mostrar información bursátil
    // únicamente para el mentor de Elon Musk

    stockPanel.hidden = mentor.id !== "elon-musk";

}
