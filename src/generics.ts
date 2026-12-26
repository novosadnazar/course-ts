
function identify<T>(arg: T): T{
    return arg
}

function sumData<DataType>(x: DataType, y: DataType): string {
    return `результат вийшов ${x} + ${y}`
}


console.log(sumData<number>(1, 2));
console.log(sumData<string>("hello", "world"));
console.log(sumData<boolean>(false, true));



function showData<DataType>(list: DataType[]) {
    return list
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
}

type AdditionFields = {
    age: number;
}

function merge<G extends object, U extends object>(obj1: G, obj2: U) {
    console.log(Object.assign(obj1, obj2));
    
    return Object.assign(obj1, obj2)
}

const merged = merge<Prsn, AdditionFields>({ nam: "nazar" }, { age: 15 }) ;

console.log(merged.nam);


// утиліта Partial робить усі поля опціональними
type UserT = {
    name: string;
    age: number;
    email: string
    registred: boolean
}

function createUser(user: Partial<UserT>) {
    const userDefault = {
        name: "",
        age: 10,
        email: ""
    }

    return {...userDefault, ...user}
}

const newUser = createUser({ name: "nazar", age: 15, email: "qwerty@gmail.com" })
console.log(newUser);


type UserR = {
  name: string;
  age: number;
  email: string;
};

let alice: UserR = {
    name: "alice",
    age: 87,
    email: "alice@gmail.com"
}

alice.name = "bob" // OK

let aliceReadonly: Readonly<UserR> = {// Readonly вказує що ми можемо тільки зчитувати поля а щмінювати не можемо
  name: "alice",
  age: 87,
  email: "alice@gmail.com",
};

// aliceReadonly.name = "bob" // error 