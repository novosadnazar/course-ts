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
function merge(obj1, obj2) {
    console.log(Object.assign(obj1, obj2));
    return Object.assign(obj1, obj2);
}
const merged = merge({ nam: "nazar" }, { age: 15 });
console.log(merged.nam);
function createUser(user) {
    const userDefault = {
        name: "",
        age: 10,
        email: ""
    };
    return { ...userDefault, ...user };
}
const newUser = createUser({ name: "nazar", age: 15, email: "qwerty@gmail.com" });
console.log(newUser);
//# sourceMappingURL=generics.js.map