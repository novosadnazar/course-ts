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
        console.log(`Welcome ${firstName} ${lastName}`);
    }
    else if (firstName !== undefined) {
        console.log(`Welcome ${firstName}`);
    }
    else {
        console.log('Welcome anonymus');
    }
};
console.log(greetUser("nazar novosad"));
console.log(greetUser("nazar"));
console.log(greetUser());
const user = {
    name: "alice",
    age: 30,
    isAdmin: false,
};
//# sourceMappingURL=function-practice.js.map