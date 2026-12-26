const userData = {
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
const hasUserLogin = (user) => "login" in user ? "user has login" : "user has not login";
// "умова" ? те що повернеться при true : те що повернеться при false
console.log(hasUserLogin(userData));
function getAccessHeroes(hero) {
    return hero.isAccess === true;
}
const heroMember = { name: "astericks", isAccess: true };
if (getAccessHeroes(heroMember)) {
    console.log(`welcome ${heroMember.name} you get access ${heroMember.isAccess}`);
}
const inputElEmail = document.querySelector(".email");
const inputElPas = document.querySelector(".password");
console.log(inputElEmail, inputElPas);
console.log("test");
export {};
//# sourceMappingURL=typeGuards.js.map