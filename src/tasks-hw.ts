// Завдання 1. Є наступний JavaScript код:
// let age = 50;
// let name = 'Max';
// let toggle = true;
// let empty = null;
// let notInitialize;
// let callback = (a) => { return 100 + a };

// Перетворіть цей код на TypeScript, вказавши відповідні типи для всіх змінних.

let age = 50;
let nam: string = "Max";
let toggle: boolean = true;
let empty: null = null;
let notInitialize: unknown;
let callback = (a: number): number => {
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

let anything: any = -20;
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

let some: unknown;
some = "Text";
let str: string;
if (typeof some === "string") {
  str = some;
}
console.log(some);


// ====================


// Завдання 4. У вас є наступний JavaScript масив:
// let person = ['Max', 21];

// Як переписати його в TypeScript, використовуючи концепцію кортежів, щоб гарантувати, що перший елемент завжди буде рядком, а другий числом?

let person: [string, number] = ["Max", 21];
console.log(person);

// ====================


// Завдання 5. Як ви визначите змінну в TypeScript, яка може приймати рядок або число (union type)? І так само визначте змінну, яка може приймати тільки одне з двох рядкових значень: 'enable' або 'disable' (literal type)?
type Id = string | number;
const userId: Id = 321;
const userName: Id = "nazar";

type Status = "enable" | "disable";
const userStatus: Status = "disable";
console.log(userId)
console.log(userName);
  console.log(userStatus);
  
  ;


// ====================


// Завдання 6. Створіть тип "Gender", використовуючи union type, який може містити значення "male", "female". Створіть змінну myGender цього типу.

type Gender = "male" | "female";
const myGender: Gender = "male";
console.log(myGender);


// ====================

// Завдання 7. У вас є два об'єкти:
// const page1 = {
//   title: 'The awesome page',
//   likes: 100,
//   accounts: ['Max', 'Anton', 'Nikita'],
//   status: 'open',
//   details: {
//     createAt: new Date('2021-01-01'),
//     updateAt: new Date('2021-05-01'),
//   }
// }

// const page2 = {
//   title: 'Python or Js',
//   likes: 5,
//   accounts: ['Alex'],
//   status: 'close',
// }

// Створіть новий тип даних, який підходить для цих двох об'єктів.

type Pages = {
  title: string;
  likes: number;
  accounts: string[];
  status: string;
  details?: {
    createAt: Date;
    updateAt: Date;
  };
};

const page1: Pages = {
  title: "The awesome page",
  likes: 100,
  accounts: ["Max", "Anton", "Nikita"],
  status: "open",
  details: {
    createAt: new Date("2021-01-01"),
    updateAt: new Date("2021-05-01"),
  },
};



const page2: Pages = {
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

export enum UserRole {
  admin = 'admin',
  editor = 'editor',
  guest = 'guest',
}

const RoleDescription: Record<UserRole, string> = {
  admin: "Admin User",
  editor: "Editor User",
  guest: "Guest User",
};
console.log(RoleDescription);
