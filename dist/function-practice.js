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
//# sourceMappingURL=function-practice.js.map