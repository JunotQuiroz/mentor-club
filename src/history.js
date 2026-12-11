// ========================================
// MENTOR CLUB - HISTORIAL CONVERSACIONAL
// ========================================

// 1. Almacenar los historiales de los mentores

const mentorHistories = new Map();


// 2. Obtener el historial de un mentor

export function getMentorHistory(mentorId) {

    if (!mentorHistories.has(mentorId)) {

        mentorHistories.set(mentorId, []);

    }

    return mentorHistories.get(mentorId);

}