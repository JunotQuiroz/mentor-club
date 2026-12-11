
// ==========================================
// MENTOR CLUB - PRUEBAS UNITARIAS DE MENTORES
// ==========================================

import { test } from "vitest";
import assert from "node:assert/strict";

import { mentors } from "../src/mentors.js";

// 1. Comprobar que mentors es un arreglo

test("El catálogo de mentores es un arreglo", () => {

    assert.equal(Array.isArray(mentors), true);

});

// 2. Comprobar la cantidad de mentores

test("Existen tres mentores registrados", () => {

    assert.equal(mentors.length, 3);

});

// 3. Comprobar los nombres de los mentores

test("Los mentores registrados son correctos", () => {

    const names = mentors.map(mentor => mentor.name);

    assert.deepEqual(names, [
        "Elon Musk",
        "Tony Stark",
        "Bruce Wayne"
    ]);

});

// 4. Comprobar que los identificadores son únicos

test("Cada mentor tiene un identificador único", () => {

    const ids = mentors.map(mentor => mentor.id);

    const uniqueIds = new Set(ids);

    assert.equal(uniqueIds.size, mentors.length);

});
