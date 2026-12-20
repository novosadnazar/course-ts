"use strict";
// enum - це список іменованих констант в якому може бути тип тільки string і number
var AnimalIds;
(function (AnimalIds) {
    AnimalIds["cat"] = "cat";
    AnimalIds["dog"] = "dog";
    AnimalIds["fish"] = "fish";
})(AnimalIds || (AnimalIds = {}));
// створення об'єктів типу Animal
let cat = {
    meow: () => "meow i am a cat",
};
let dog = {
    bark: () => "woof i am a dog",
};
let fish = {
    swim: () => undefined,
};
var UserRole;
(function (UserRole) {
    UserRole["Admin"] = "Admin";
    UserRole["Moderator"] = "Moderator";
    UserRole["User"] = "User";
})(UserRole || (UserRole = {}));
const users = [
    {
        name: "nazar",
        role: UserRole.Admin,
        isActive: true,
    },
    {
        name: "dmytro",
        role: UserRole.User,
        isActive: false,
    },
    {
        name: "Oleksandr",
        role: UserRole.Moderator,
        isActive: true,
    },
    {
        name: "Kostyantyn",
        role: UserRole.User,
        isActive: true,
    },
];
function getActiveAdmins(users) {
    return users.filter((user) => {
        return user.role === UserRole.Admin && user.isActive === true;
    });
}
//# sourceMappingURL=enum.js.map