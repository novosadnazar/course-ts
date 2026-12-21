// TODO: типізуй функцію getBookstitles(books),
// яка буде приймати до пареметру books масив книг, а повертати буде масив із назвами книг

interface Book {
  title: string;
  description: string;
  rating: number;
}

const books = [
  {
    title: "JS",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugit, tenetur.",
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
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugit, tenetur.",
    rating: 9,
  },
];
const getBooksTitles = (books: Book[]): string[] =>
  books.map((book: Book): string => book.title);

console.log(getBooksTitles(books));

// TODO: зробіть параметри функції greetUser опціональним, щоб виправити помилки типізації очікується, що функцію можуть викликати з двома, одним аргументом або без аргументів функція виводить до консолі:
// -якщо 2 аргументи, "Welcome {{firstName}} {{lastName}}"
// -якщо 1 аргумент, "Welcome {{firstName}}"
// -якщо без аргументів, "Welcome anonymus"

const greetUser = (firstName?: string, lastName?: string): string => {
  if (lastName !== undefined) {
    return `Welcome ${firstName} ${lastName}`;
  } else if (firstName !== undefined) {
   return `Welcome ${firstName}`;
  } else {
    return "Welcome anonymus";
  }
};
console.log(greetUser("nazar", "novosad"));
console.log(greetUser("nazar"));
console.log(greetUser());

// TODO: опиши тип для об'єкта користувача.

type User = {
  name: string;
  age: number;
  isAdmin: boolean;
};

const user: User = {
  name: "alice",
  age: 30,
  isAdmin: false,
};

//TODO типізуй масив чисел та рядків

const numbers: number[] = [1, 2, 3];
const tags: string[] = ["js", "ts", "node"];
console.log(numbers);
console.log(tags);

// TODO типізуй функцію додавання

function add(a: number, b: number): number {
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

enum StatusType {
  Pending = "Pending",
  Shipped = "Shipped",
  Delivered = "Delivered",
  Cancelled = "Cancelled",
}

interface OrderStatusMessages {
  [StatusType.Pending]: string;
  [StatusType.Shipped]: string;
  [StatusType.Delivered]: string;
  [StatusType.Cancelled]: string;
}

const orderStatusMesenge: OrderStatusMessages = {
  [StatusType.Pending]: "Ваше замовлення в обробці.",
  [StatusType.Shipped]: "Замовлення було відправлено.",
  [StatusType.Delivered]: "Замовлення доставлено.",
  [StatusType.Cancelled]: "Замовлення було відхилено.",
};

function checkOrderStatus(status: StatusType): string {
  return orderStatusMesenge[status];
}
console.log(checkOrderStatus(StatusType.Pending));
console.log(checkOrderStatus(StatusType.Shipped));
console.log(checkOrderStatus(StatusType.Delivered));
console.log(checkOrderStatus(StatusType.Cancelled));


// TODO: Опиши тип для користувача з необов'язковим email

type UserAB = {
  id: number,
  firstName: string,
  email?: string, 
}

const userA: UserAB = {
  id: 1,
  firstName: "Ellen",
  email: "elleng"
}

const userB: UserAB = {
  id: 2,
  firstName: "Margaret",
}
console.log(userA);
console.log(userB);



// TODO: функція повертає або число або помилку (union тип)

function parseNumber(str: string): number | Error {
  const num = Number(str);
  // return Number.isNaN(num) ? new Error("invalid number") : num;
  return typeof num === "number" ? new Error("invalid number") : num;
}

console.log(parseNumber("qwerty")); 
console.log(parseNumber("18"));     


// TODO: Створити тип для результату API-запиту.

type Users = {
  id: number;
  firstName: string;
  lastName: string;
};

type Api = {
  data: Users[];
  statusCode: number;
  error?: "Not Found";
};


const resultA: Api = {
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

const resultB: Api = {
  data: [],
  statusCode: 404,
  error: "Not Found",
}

console.log(resultA, resultB);



type callbackType = (event: object,  ...args: any[]) => void

function handleEvent(event: string, callback: callbackType):void {
  console.log("Clicked");
}

handleEvent("mouseover", (event, x, y ) => {
  console.log(`Mouse at ${x}, ${y}`);
  
})



// TODO: Pick<Type, Keys>
// TODO: Є тип User, створи тип UserPreview, який містить лише id i name

type User2 = {
  id: number;
  name: string;
  email: string;
  age: number;
}

type UserPreview = {
  id: number;
  name: string
}

// TODO: Створи функцію getProperty<T,K>(obj: T, key: K), яка повертає значення властивості об'єкта за ключем

function getProperty<T extends object, K extends keyof T>(obj: T, key: K){
 return obj[key]
  
}

console.log(getProperty({ firstName: "Joseph" }, "firstName"));
console.log(getProperty({ title: "apple", price: 50 }, "price"));


// TODO: Omit<Type, Keys>
// TODO: Створи тип userWithoutEmail, в якому немає поля email.

type userWithoutEmail = Omit<User2, "email">


// TODO: Partial<Type>
//TODO: Створи функцію updateUser, яка приймає часткові оновлення для користувача

type User3 = {
  id: number;
  name: string;
  email: string;
  age: number;
};

function updateUser(user: User3, updates: Partial<User3>): User3 {
  return {
    ...user,
    ...updates,
  };
}

const useR: User3 = {
  id: 1,
  name: "jordan",
  email: "jordan@gmail.com",
  age: 29,
}

console.log(updateUser(useR, { email: "jordan@gmail.com" }));


// TODO: Record<Keys, Type>
// TODO: Створи тип RolePermissions, який відображає список ролей користувачів і їхні права

type Role = "admin" | "user" | "guest";

type PermissionsList = {
  canEdit: boolean;
  canDelete: boolean
}

type RolePermissions = Record<Role, PermissionsList>

const roles: RolePermissions = {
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
