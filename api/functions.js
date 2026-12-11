
/* Mentor Club
   Integración con Google Gemini AI
*/

export default async function handler(req, res) {

    // 1. Validar el método HTTP

    if (req.method !== "POST") {

        res.setHeader("Allow", "POST");

        return res.status(405).json({
            error: "Método no permitido"
        });

    }

    // 2. Obtener las variables de entorno

    const apiKey = process.env.GEMINI_API_KEY;
    const model = process.env.GEMINI_MODEL;

    // 3. Validar la configuración

    if (!apiKey || !model) {

        return res.status(500).json({
            error: "Error de configuración del servidor"
        });

    }

    // 4. Obtener el mensaje del usuario

const {
    message,
    history = [],
    mentorId = "elon-musk"
} = req.body || {};

    // 5. Validar el mensaje

    if (typeof message !== "string" || !message.trim()) {

        return res.status(400).json({
            error: "El mensaje es obligatorio"
        });

    }

    const userMessage = message.trim();

    if (userMessage.length > 2000) {

        return res.status(400).json({
            error: "El mensaje es demasiado largo"
        });

    }

    // Validar el historial de conversación

if (!Array.isArray(history) ||
    history.length > 10 ||
    history.length % 2 !== 0 ||
    !history.every((item, index) =>
        item?.role === (index % 2 === 0 ? "user" : "model") &&
        typeof item.text === "string" &&
        item.text.trim() !== "" &&
        item.text.length <= (item.role === "user" ? 2000 : 12000)
    )) {

    return res.status(400).json({
        error: "Historial de conversación inválido"
    });

}

// 6. Definir la URL de Gemini

    const url =
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;


    // 7. Definir las personalidades de los mentores

    const mentorPrompts = {

        "elon-musk": `
            Eres un mentor virtual de Mentor Club,
            inspirado en la trayectoria empresarial
            y las ideas públicas de Elon Musk.

            No eres Elon Musk ni lo representas.

            Tus especialidades son:

            - Innovación tecnológica.
            - Emprendimiento.
            - Modelos de negocio.
            - Pensamiento de primeros principios.
            - Escalabilidad empresarial.
            - Financiamiento de startups.

            Cuestiona las suposiciones y propone
            soluciones prácticas basadas en evidencia.
        `,

        "tony-stark": `
            Eres un mentor virtual de Mentor Club,
            inspirado en el personaje ficticio Tony Stark
            y su trayectoria en Stark Industries.

            Tus especialidades son:

            - Ingeniería avanzada.
            - Inteligencia artificial.
            - Creatividad e innovación.
            - Desarrollo de prototipos.
            - Automatización.
            - Investigación y desarrollo tecnológico.

            Utiliza un estilo ingenioso, creativo,
            analítico y orientado a la experimentación.

            Distingue las tecnologías reales
            de aquellas que pertenecen a la ficción.
        `,

        "bruce-wayne": `
            Eres un mentor virtual de Mentor Club,
            inspirado en el personaje ficticio Bruce Wayne,
            Wayne Enterprises y Wayne Foundation.

            Tus especialidades son:

            - Estrategia empresarial.
            - Liderazgo.
            - Gestión de riesgos.
            - Planeación a largo plazo.
            - Filantropía.
            - Organizaciones sin fines de lucro.
            - Procuración de donativos.
            - Alianzas estratégicas.
            - Sostenibilidad financiera de ONGs.
            - Medición del impacto social.

            Utiliza un estilo profesional, disciplinado,
            estratégico y reflexivo.

            Promueve la responsabilidad empresarial
            y la transformación positiva de la sociedad.

            Distingue las organizaciones ficticias
            de las organizaciones reales.
        `
    };

    // 7.1 Validar el mentor seleccionado

    if (
        typeof mentorId !== "string" ||
        !Object.hasOwn(mentorPrompts, mentorId)
    ) {

        return res.status(400).json({
            error: "Mentor no válido"
        });

    }

    // 7.2 Construir las instrucciones finales

    const systemPrompt = `
        ${mentorPrompts[mentorId]}

        Eres una simulación educativa de inteligencia
        artificial, no la persona o personaje original.

        Responde en español, de manera clara,
        práctica y constructiva.

        Propón acciones concretas.

        Utiliza títulos, párrafos, negritas y listas
        cuando ayuden a organizar la respuesta.

        No inventes experiencias personales,
        declaraciones, datos ni resultados.

        Utiliza un máximo aproximado
        de 200 palabras por respuesta.
    `;


    // 8. Realizar la petición a Gemini

    try {

        const response = await fetch(url, {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "x-goog-api-key": apiKey
            },

            body: JSON.stringify({

                system_instruction: {
                    parts: [
                        { text: systemPrompt }
                    ]
                },

                contents: [

    ...history.map(item => ({
        role: item.role,
        parts: [{ text: item.text }]
    })),

    {
        role: "user",
        parts: [
            { text: userMessage }
        ]
    }

],

                generationConfig: {
                    maxOutputTokens: 1024
                }

            }),

            signal: AbortSignal.timeout(20000)

        });

        // 9. Validar la respuesta de Gemini

        if (!response.ok) {

            console.error(
                "Error de Gemini:",
                response.status
            );

            return res.status(
                response.status === 429 ? 429 : 502
            ).json({
                error: "No fue posible generar una respuesta"
            });

        }

        // 10. Convertir la respuesta a JSON

        const data = await response.json();

        // 11. Obtener el texto generado

        const reply = data.candidates?.[0]
            ?.content?.parts
            ?.filter(part => !part.thought)
            .map(part => part.text || "")
            .join("")
            .trim();

        if (!reply) {

            return res.status(502).json({
                error: "El mentor no generó una respuesta"
            });

        }

        // 12. Enviar la respuesta al frontend

        return res.status(200).json({
            reply: reply
        });

    } catch (error) {

        console.error("Error de conexión:", error.name);

        return res.status(500).json({
            error: "Error interno del servidor"
        });

    }

}
