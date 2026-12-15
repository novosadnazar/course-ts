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
const getBooksTitles = (books: Book[]): string[] => books.map((book: Book): string => book.title )


console.log(getBooksTitles(books));


// TODO: зробіть параметри функції greetUser опціональним, щоб виправити помилки типізації очікується, що функцію можуть викликати з двома, одним аргументом або без аргументів функція виводить до консолі: 
// -якщо 2 аргументи, "Welcome {{firstName}} {{lastName}}" 
// -якщо 1 аргумент, "Welcome {{firstName}}" 
// -якщо без аргументів, "Welcome anonymus"

const greetUser = (firstName?: string, lastName?: string): void => {
  if (lastName !== undefined) {
    console.log(`Welcome ${firstName} ${lastName}`);
    
  }else if (firstName !== undefined) {
    console.log(`Welcome ${firstName}`);
    
  } else {
    console.log('Welcome anonymus');
    
  }
}
console.log(greetUser("nazar novosad"));
console.log(greetUser("nazar"));
console.log(greetUser());



// TODO: опиши тип для об'єкта користувача.

type User = {
  name: string;
  age: number;
  isAdmin: boolean;
}

const user: User = {
  name: "alice",
  age: 30,
  isAdmin: false,
}
