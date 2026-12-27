function identify<T>(arg: T): T {
  return arg;
}

function sumData<DataType>(x: DataType, y: DataType): string {
  return `результат вийшов ${x} + ${y}`;
}

console.log(sumData<number>(1, 2));
console.log(sumData<string>("hello", "world"));
console.log(sumData<boolean>(false, true));

function showData<DataType>(list: DataType[]) {
  return list;
}

console.log(showData<number>([1, 2, 34]));
console.log(showData<string>(["a", "w", "f"]));

// function merge(obj1: object, obj2: object) {
//     return Object.assign(obj1, obj2)
// }
// const merged = merge({ name: "nazar" }, { age: 15 }) as {name: string, age: number}

// console.log(merged.name);

type Prsn = {
  nam: string;
};

type AdditionFields = {
  age: number;
};

// function merge<G extends object, U extends object>(obj1: G, obj2: U) {
//   console.log(Object.assign(obj1, obj2));

//   return Object.assign(obj1, obj2);
// }

// const merged = merge<Prsn, AdditionFields>({ nam: "nazar" }, { age: 15 });

// console.log(merged.nam);

// ==========================================================================

//  УТИЛІТНІ ТИПИ

// ==========================================================================

// утиліта Partial робить усі поля опціональними
type UserT = {
  name: string;
  age: number;
  email: string;
  registred: boolean;
};

function createUser(user: Partial<UserT>) {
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

type UserR = {
  name: string;
  age: number;
  email: string;
};

let alice: UserR = {
  name: "alice",
  age: 87,
  email: "alice@gmail.com",
};

alice.name = "bob"; // OK

let aliceReadonly: Readonly<UserR> = {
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

function merge<T extends object>(objA: T, objB: T): T {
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
