"use strict";
// Завдання 1. Є наступний JavaScript код:
// let age = 50;
// let name = 'Max';
// let toggle = true;
// let empty = null;
// let notInitialize;
// let callback = (a) => { return 100 + a };
// Перетворіть цей код на TypeScript, вказавши відповідні типи для всіх змінних.
let age = 50;
let nam = "Max";
let toggle = true;
let empty = null;
let notInitialize;
let callback = (a) => {
    return 100 + a;
};
// Завдання 2. JavaScript змінна може зберігати значення будь-якого типу:
// let anything = -20;
// anything = 'Text';
// anything = {};
// Який тип ви надаєте змінній anything в TypeScript, щоб зберегти її гнучкість?
let anything = -20;
anything = "Text";
anything = {};
// Завдання 3. У TypeScript тип unknown дозволяє нам зберігати будь-які значення, але ми можемо привласнити unknown змінну безпосередньо інший змінної, якщо ми впевнені у її типі. У вас є наступний код:
// let some:unknown;
// some = 'Text';
// let str: string;
// str = some;
// Що потрібно виправити в цьому коді, щоб він став правильним та безпечним?
let some;
some = "Text";
let str;
if (typeof some === "string") {
    str = some;
}
//# sourceMappingURL=tasks-hw.js.map