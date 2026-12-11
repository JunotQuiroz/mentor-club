// ========================================
// MENTOR CLUB - PRUEBAS DEL BACKEND
// ========================================

import {
    test,
    expect,
    vi,
    beforeEach,
    afterEach
} from "vitest";

import handler from "../api/functions.js";


// 1. Simular la respuesta del servidor

function createResponse() {

    const res = {

        setHeader: vi.fn(),
        status: vi.fn(),
        json: vi.fn()

    };

    res.status.mockReturnValue(res);

    return res;

}


// 2. Preparar el entorno de pruebas

beforeEach(() => {

    vi.stubEnv("GEMINI_API_KEY", "test-key");

    vi.stubEnv("GEMINI_MODEL", "test-model");

    vi.stubGlobal("fetch", vi.fn());

});


// 3. Restaurar el entorno

afterEach(() => {

    vi.unstubAllEnvs();

    vi.unstubAllGlobals();

});


// PRUEBA 1
// Rechazar métodos HTTP incorrectos

test("Rechaza peticiones GET", async () => {

    const req = {
        method: "GET"
    };

    const res = createResponse();

    await handler(req, res);

    expect(res.status).toHaveBeenCalledWith(405);

    expect(fetch).not.toHaveBeenCalled();

});


// PRUEBA 2
// Rechazar mensajes vacíos

test("Rechaza mensajes vacíos", async () => {

    const req = {
        method: "POST",
        body: {
            message: "",
            mentorId: "elon-musk",
            history: []
        }
    };

    const res = createResponse();

    await handler(req, res);

    expect(res.status).toHaveBeenCalledWith(400);

    expect(fetch).not.toHaveBeenCalled();

});


// PRUEBA 3
// Rechazar mentores inexistentes

test("Rechaza mentores no registrados", async () => {

    const req = {
        method: "POST",
        body: {
            message: "Hola",
            mentorId: "superman",
            history: []
        }
    };

    const res = createResponse();

    await handler(req, res);

    expect(res.status).toHaveBeenCalledWith(400);

    expect(fetch).not.toHaveBeenCalled();

});


// PRUEBA 4
// Simular una respuesta exitosa de Gemini

test("Devuelve una respuesta de Gemini", async () => {

    fetch.mockResolvedValue({

        ok: true,

        json: async () => ({

            candidates: [
                {
                    content: {
                        parts: [
                            {
                                text: "Hola desde Mentor Club"
                            }
                        ]
                    }
                }
            ]

        })

    });

    const req = {
        method: "POST",
        body: {
            message: "Hola",
            mentorId: "tony-stark",
            history: []
        }
    };

    const res = createResponse();

    await handler(req, res);

    expect(res.status).toHaveBeenCalledWith(200);

    expect(res.json).toHaveBeenCalledWith({
        reply: "Hola desde Mentor Club"
    });

    expect(fetch).toHaveBeenCalledTimes(1);

});