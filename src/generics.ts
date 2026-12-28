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
type Result = Array<string | number>;

function getPromise(): Promise<Result> {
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

type AllType = {
  name: string;
  position: number;
  color: string;
  weight: number;
};

function compare<T extends keyof AllType, U extends keyof AllType>(
  top: Pick<AllType, "name" | "color">,
  bottom: Pick<AllType, "position" | "weight">,
): AllType {
  return {
    name: top.name,
    color: top.color,
    position: bottom.position,
    weight: bottom.weight,
  };
}

// Завдання 4. Використовуйте generics та інтерфейси, щоб виправити помилку в наступних класах:
interface PageProps {
  title: string;
}

class Component<T> {
  constructor(public props: T) {}
}

class Page extends Component<PageProps> {
  pageInfo() {
    console.log(this.props.title);
  }
}

// Завдання 5. Вам потрібно реалізувати інтерфейс KeyValuePair,
//  який описує пару ключ-значення. Використовуйте generics,
//  щоб цей інтерфейс міг працювати з будь-якими типами ключів та значень.

interface KeyValuePair<T, U> {
  key: T;
  value: U;
}

// Завдання 6. Ви маєте форму реєстрації користувачів. Іноді потрібно
// попередньо заповнити форму даними користувача для оновлення його
// профілю. Однак вам не завжди потрібно заповнити всі поля.
// Наприклад, користувач може хотіти оновити лише свій email та пароль,
// залишивши ім'я та прізвище без змін.

// Виправте тип у аргументі функції так, щоб не було помилок типу.

type UserS = {
  name: string;
  surname: string;
  email: string;
  password: string;
};

function createOrUpdateUser(initialValues: Partial<UserS>) {
    // Оновлення користувача
    return {...initialValues}
}

createOrUpdateUser({ email: "user@mail.com", password: "password123" });



// Завдання 7. У вас є перелік UserRole, який використовується для
// класифікації користувачів у вашому додатку. Ви хочете створити об'єкт
// RoleDescription, який зіставлятиме кожну роль користувача з її описом.


enum AccessRole {
  admin = "admin",
  editor = "editor",
  guest = "guest",
}


// Замініть наступний код на версію за допомогою Record

const RoleDescription: Record<AccessRole, string> = {
  admin: "Admin User",
  editor: "Editor User",
  guest: "Guest User",
};

