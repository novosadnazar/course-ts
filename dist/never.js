"use strict";
// Тип Never — це коли функція ніколи не закінчується та
// нічого не повертає. Часто тип never використовується
// для функцій, які завжди викидають вийняток або у
// нескінченних циклах.
function throwError(messange) {
    throw new Error(messange);
}
function infiniteLoop() {
    while (true) { }
}
//# sourceMappingURL=never.js.map