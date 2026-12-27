"use strict";
function identify(arg) {
    return arg;
}
function sumData(x, y) {
    return `результат вийшов ${x} + ${y}`;
}
console.log(sumData(1, 2));
console.log(sumData("hello", "world"));
console.log(sumData(false, true));
function showData(list) {
    return list;
}
console.log(showData([1, 2, 34]));
console.log(showData(["a", "w", "f"]));
function createUser(user) {
    const userDefault = {
        name: "",
        age: 10,
        email: "",
    };
    return { ...userDefault, ...user };
}
const newUser = createUser({
    name: "nazar",
    age: 15,
    email: "qwerty@gmail.com",
});
console.log(newUser);
let alice = {
    name: "alice",
    age: 87,
    email: "alice@gmail.com",
};
alice.name = "bob"; // OK
let aliceReadonly = {
    // Readonly вказує що ми можемо тільки зчитувати поля а щмінювати не можемо
    name: "alice",
    age: 87,
    email: "alice@gmail.com",
};
// aliceReadonly.name = "bob" // error
//==========================================================================
//                        ДОМАШНЄ ЗАВДАННЯ
//==========================================================================
// Завдання 1. Є функція getPromise(), яка повертає проміс,
// що дозволяється в масив, що містить рядки та числа.
//  Доповніть цю функцію, використовуючи generics,
// щоб вона повертала правильний тип.
function getPromise() {
    return new Promise((resolve) => {
        resolve(["Text", 50]);
    });
}
getPromise().then((data) => {
    console.log(data);
});
// Завдання 2. У вас є функція merge, яка поєднує два об'єкти.
// Використовуйте generics, щоб вказати, що ці об'єкти можуть бути будь-якого типу.
function merge(objA, objB) {
    return Object.assign(objA, objB);
}
// Завдання 3. У вас є тип AllType. Існує функція compare, яка приймає два
// об'єкти. Ці об'єкти містять поля AllType. Ваше завдання –
// використовувати Pick та generics для вказівки, що поля цих об'єктів
// належать AllType. Функція compare повинна повертати AllType.
// type AllType = {
//   name: string;
//   position: number;
//   color: string;
//   weight: number;
// };
// function compare(top, bottom): AllType {
//   return {
//     name: top.name,
//     color: top.color,
//     position: bottom.position,
//     weight: bottom.weight,
//   };
// }
//# sourceMappingURL=generics.js.map