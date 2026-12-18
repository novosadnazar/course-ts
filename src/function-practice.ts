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

const greetUser = (firstName?: string, lastName?: string): void => {
  if (lastName !== undefined) {
    console.log(`Welcome ${firstName} ${lastName}`);
  } else if (firstName !== undefined) {
    console.log(`Welcome ${firstName}`);
  } else {
    console.log("Welcome anonymus");
  }
};
console.log(greetUser("nazar novosad"));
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

enum Status {
  Pending = "Pending",
  Shipped = "Shipped",
  Delivered = "Delivered",
  Cancelled = "Cancelled",
}

interface OrderStatusMessages {
  [Status.Pending]: string;
  [Status.Shipped]: string;
  [Status.Delivered]: string;
  [Status.Cancelled]: string;
}

const orderStatusMesenge: OrderStatusMessages = {
  [Status.Pending]: "Ваше замовлення в обробці.",
  [Status.Shipped]: "Замовлення було відправлено.",
  [Status.Delivered]: "Замовлення доставлено.",
  [Status.Cancelled]: "Замовлення було відхилено.",
};

function checkOrderStatus(status: Status): string {
  return orderStatusMesenge[status];
}
console.log(checkOrderStatus(Status.Pending));
console.log(checkOrderStatus(Status.Shipped));
console.log(checkOrderStatus(Status.Delivered));
console.log(checkOrderStatus(Status.Cancelled));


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
  return Number.isNaN(num) ? new Error("invalid number") : num;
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
