"use strict";
// TODO: типізуй функцію getBookstitles(books),
// яка буде приймати до пареметру books масив книг, а повертати буде масив із назвами книг
const books = [
    {
        title: "JS",
        description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugit, tenetur.",
        rating: 9,
    },
    {
        title: "HTML",
        description: "Lorem ipsum dolor sit amet, consecteturisicing el",
        rating: 8.5,
    },
    {
        title: "css",
        description: "it amet, consectetur adipisicing elit. Fugit, tenetur.",
        rating: 9,
    },
    {
        title: "React",
        description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugit, tenetur.",
        rating: 9,
    },
];
const getBooksTitles = (books) => books.map((book) => book.title);
console.log(getBooksTitles(books));
// TODO: зробіть параметри функції greetUser опціональним, щоб виправити помилки типізації очікується, що функцію можуть викликати з двома, одним аргументом або без аргументів функція виводить до консолі:
// -якщо 2 аргументи, "Welcome {{firstName}} {{lastName}}"
// -якщо 1 аргумент, "Welcome {{firstName}}"
// -якщо без аргументів, "Welcome anonymus"
const greetUser = (firstName, lastName) => {
    if (lastName !== undefined) {
        return `Welcome ${firstName} ${lastName}`;
    }
    else if (firstName !== undefined) {
        return `Welcome ${firstName}`;
    }
    else {
        return "Welcome anonymus";
    }
};
console.log(greetUser("nazar", "novosad"));
console.log(greetUser("nazar"));
console.log(greetUser());
const user = {
    name: "alice",
    age: 30,
    isAdmin: false,
};
//TODO типізуй масив чисел та рядків
const numbers = [1, 2, 3];
const tags = ["js", "ts", "node"];
console.log(numbers);
console.log(tags);
// TODO типізуй функцію додавання
function add(a, b) {
    return a + b;
}
console.log(add(1, 3));
/*
TODO: Створити перерахування (enum) для статусу замовлення.
TODO: Очікується: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled'.
TODO: Створи функцію checkOrderStatus(status), яка перевіряє статус замовлення і повертає відповідне повідомлен[ня].
TODO: Pending - 'Ваше замовлення в обробці.'
TODO: Shipped - 'Замовлення було відправлено.'
TODO: Delivered - 'Замовлення доставлено.'
TODO: Cancelled - 'Замовлення було відхилено.'
*/
var StatusType;
(function (StatusType) {
    StatusType["Pending"] = "Pending";
    StatusType["Shipped"] = "Shipped";
    StatusType["Delivered"] = "Delivered";
    StatusType["Cancelled"] = "Cancelled";
})(StatusType || (StatusType = {}));
const orderStatusMesenge = {
    [StatusType.Pending]: "Ваше замовлення в обробці.",
    [StatusType.Shipped]: "Замовлення було відправлено.",
    [StatusType.Delivered]: "Замовлення доставлено.",
    [StatusType.Cancelled]: "Замовлення було відхилено.",
};
function checkOrderStatus(status) {
    return orderStatusMesenge[status];
}
console.log(checkOrderStatus(StatusType.Pending));
console.log(checkOrderStatus(StatusType.Shipped));
console.log(checkOrderStatus(StatusType.Delivered));
console.log(checkOrderStatus(StatusType.Cancelled));
const userA = {
    id: 1,
    firstName: "Ellen",
    email: "elleng"
};
const userB = {
    id: 2,
    firstName: "Margaret",
};
console.log(userA);
console.log(userB);
// TODO: функція повертає або число або помилку (union тип)
function parseNumber(str) {
    const num = Number(str);
    // return Number.isNaN(num) ? new Error("invalid number") : num;
    return typeof num === "number" ? new Error("invalid number") : num;
}
console.log(parseNumber("qwerty"));
console.log(parseNumber("18"));
const resultA = {
    data: [
        {
            id: 1,
            firstName: "Ricky",
            lastName: "Parcker",
        },
        {
            id: 2,
            firstName: "Lettie",
            lastName: "Fletcher",
        },
        {
            id: 3,
            firstName: "Dylan",
            lastName: "Gill",
        },
    ],
    statusCode: 200,
};
const resultB = {
    data: [],
    statusCode: 404,
    error: "Not Found",
};
console.log(resultA, resultB);
function handleEvent(event, callback) {
    console.log("Clicked");
}
handleEvent("mouseover", (event, x, y) => {
    console.log(`Mouse at ${x}, ${y}`);
});
// TODO: Створи функцію getProperty<T,K>(obj: T, key: K), яка повертає значення властивості об'єкта за ключем
function getProperty(obj, key) {
    return obj[key];
}
console.log(getProperty({ firstName: "Joseph" }, "firstName"));
console.log(getProperty({ title: "apple", price: 50 }, "price"));
function updateUser(user, updates) {
    return {
        ...user,
        ...updates,
    };
}
const useR = {
    id: 1,
    name: "jordan",
    email: "jordan@gmail.com",
    age: 29,
};
console.log(updateUser(useR, { email: "jordan@gmail.com" }));
const roles = {
    admin: {
        canEdit: true,
        canDelete: true,
    },
    user: {
        canEdit: true,
        canDelete: false,
    },
    guest: {
        canEdit: false,
        canDelete: false,
    },
};
const qwerty = 132;
console.log(typeof qwerty);
//# sourceMappingURL=function-practice.js.map