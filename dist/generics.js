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
function compare(top, bottom) {
    return {
        name: top.name,
        color: top.color,
        position: bottom.position,
        weight: bottom.weight,
    };
}
class Component {
    constructor(props) {
        this.props = props;
    }
}
class Page extends Component {
    pageInfo() {
        console.log(this.props.title);
    }
}
function createOrUpdateUser(initialValues) {
    // Оновлення користувача
    return { ...initialValues };
}
createOrUpdateUser({ email: "user@mail.com", password: "password123" });
// Завдання 7. У вас є перелік UserRole, який використовується для
// класифікації користувачів у вашому додатку. Ви хочете створити об'єкт
// RoleDescription, який зіставлятиме кожну роль користувача з її описом.
var AccessRole;
(function (AccessRole) {
    AccessRole["admin"] = "admin";
    AccessRole["editor"] = "editor";
    AccessRole["guest"] = "guest";
})(AccessRole || (AccessRole = {}));
// Замініть наступний код на версію за допомогою Record
const RoleDescription = {
    admin: "Admin User",
    editor: "Editor User",
    guest: "Guest User",
};
//# sourceMappingURL=generics.js.map