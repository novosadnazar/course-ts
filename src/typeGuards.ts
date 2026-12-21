import { use } from "react";

type UserData = {
  email: string;
  password: number;
  login?: string;
};

const userData: UserData = {
  email: "hello@gmail.com",
  password: 1234567,
  //   login: "qwert",
};

// function hasUserLogin(user: UserData) {
// if ("login" in user) {
//       return "user has login"
// }

//   return "user has not login"
// }

const hasUserLogin = (user: UserData): string => "login" in user ? "user has login" : "user has not login";
    // "умова" ? те що повернеться при true : те що повернеться при false



console.log(hasUserLogin(userData));




// in  перевіряє чи є щосб десь
// is є 
// as як

// TODO: в грі є герої ельфи та орки потрібно превірити чи дамо доступ до фореці. 
// в ельфів є метод який каже слово пароль для доступу а в орків немає але є метод (постукати в двері)


type Elfs = {
    name: string;
    isAccess: boolean;
};

type Orks = {
  name: string;
    isAccess: boolean;
};

type Hero = Elfs | Orks;

function getAccessHeroes(hero: Hero): hero is Elfs {
    return (hero as Elfs).isAccess === true
}

const heroMember = { name: "astericks", isAccess: true };

if (getAccessHeroes(heroMember)) {
    console.log(`welcome ${heroMember.name} you get access ${heroMember.isAccess}`);
    
}



const inputElEmail = document.querySelector(".email")
const inputElPas = document.querySelector(".password");

console.log(inputElEmail, inputElPas );
console.log("test");
