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
console.log(age);
console.log(nam);
console.log(toggle);
console.log(empty);
console.log(notInitialize);
console.log(callback(5));
// ====================
// Завдання 2. JavaScript змінна може зберігати значення будь-якого типу:
// let anything = -20;
// anything = 'Text';
// anything = {};
// Який тип ви надаєте змінній anything в TypeScript, щоб зберегти її гнучкість?
let anything = -20;
anything = "Text";
anything = {};
console.log(anything);
// ====================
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
console.log(some);
// ====================
// Завдання 4. У вас є наступний JavaScript масив:
// let person = ['Max', 21];
// Як переписати його в TypeScript, використовуючи концепцію кортежів, щоб гарантувати, що перший елемент завжди буде рядком, а другий числом?
let person = ["Max", 21];
console.log(person);
const userId = 321;
const userName = "nazar";
const userStatus = "disable";
console.log(userId);
console.log(userName);
console.log(userStatus);
;
const myGender = "male";
console.log(myGender);
const page1 = {
    title: "The awesome page",
    likes: 100,
    accounts: ["Max", "Anton", "Nikita"],
    status: "open",
    details: {
        createAt: new Date("2021-01-01"),
        updateAt: new Date("2021-05-01"),
    },
};
const page2 = {
    title: "Python or Js",
    likes: 5,
    accounts: ["Alex"],
    status: "close",
};
console.log(page1);
console.log(page2);
// Завдання 8. У вас є перелік UserRole, який використовується для класифікації користувачів у вашому додатку. Ви хочете створити об'єкт RoleDescription, який зіставлятиме кожну роль користувача з її описом.
// export enum UserRole {
//   admin = 'admin',
//   editor = 'editor',
//   guest = 'guest',
// }
// // Замініть наступний код на версію за допомогою Record
// const RoleDescription = {
//   admin: 'Admin User',
//   editor: 'Editor User',
//   guest: 'Guest User',
// };
export var UserRole;
(function (UserRole) {
    UserRole["admin"] = "admin";
    UserRole["editor"] = "editor";
    UserRole["guest"] = "guest";
})(UserRole || (UserRole = {}));
const RoleDescription = {
    admin: "Admin User",
    editor: "Editor User",
    guest: "Guest User",
};
console.log(RoleDescription);
//# sourceMappingURL=tasks-hw.js.map