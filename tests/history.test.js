
// ==========================================
// MENTOR CLUB - PRUEBAS UNITARIAS DE MEMORIA
// ==========================================

import { test } from "vitest";
import assert from "node:assert/strict";

import { getMentorHistory } from "../src/history.js";

// 1. Comprobar la creación de un historial vacío

test("Un historial nuevo comienza vacío", () => {

    const history = getMentorHistory("test-empty");

    assert.deepEqual(history, []);

});

// 2. Comprobar el almacenamiento de mensajes

test("El historial permite almacenar mensajes", () => {

    const history = getMentorHistory("test-message");

    history.push({
        role: "user",
        text: "Mi startup se llama DocInWay"
    });

    assert.equal(history.length, 1);

    assert.equal(
        history[0].text,
        "Mi startup se llama DocInWay"
    );

});

// 3. Comprobar la recuperación del historial

test("El mentor conserva su historial en memoria", () => {

    const history = getMentorHistory("test-memory");

    history.push({
        role: "user",
        text: "Me llamo Junot"
    });

    const recoveredHistory =
        getMentorHistory("test-memory");

    assert.equal(recoveredHistory, history);

    assert.equal(
        recoveredHistory[0].text,
        "Me llamo Junot"
    );

});

// 4. Comprobar la independencia de los mentores

test("Los tres mentores tienen historiales independientes", () => {

    const elonHistory = getMentorHistory("elon-musk");

    const tonyHistory = getMentorHistory("tony-stark");

    const bruceHistory = getMentorHistory("bruce-wayne");

    elonHistory.push({
        role: "user",
        text: "DocInWay"
    });

    tonyHistory.push({
        role: "user",
        text: "Inteligencia artificial"
    });

    bruceHistory.push({
        role: "user",
        text: "Todo Inclusión"
    });

    assert.notEqual(elonHistory, tonyHistory);
    assert.notEqual(elonHistory, bruceHistory);
    assert.notEqual(tonyHistory, bruceHistory);

    assert.equal(elonHistory.length, 1);
    assert.equal(tonyHistory.length, 1);
    assert.equal(bruceHistory.length, 1);

    assert.equal(elonHistory[0].text, "DocInWay");

    assert.equal(
        tonyHistory[0].text,
        "Inteligencia artificial"
    );

    assert.equal(
        bruceHistory[0].text,
        "Todo Inclusión"
    );

});
