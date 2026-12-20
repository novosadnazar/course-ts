// enum - це список іменованих констант в якому може бути тип тільки string і number

enum AnimalIds {
  cat = "cat",
  dog = "dog",
  fish = "fish",
}

type Animal = {
  [AnimalIds.cat]: {
    meow: () => string;
  };
  [AnimalIds.dog]: {
    bark: () => string;
  };
  [AnimalIds.fish]: {
    swim: () => undefined;
  };
};

// створення об'єктів типу Animal
let cat: Animal[AnimalIds.cat] = {
  meow: () => "meow i am a cat",
};

let dog: Animal[AnimalIds.dog] = {
  bark: () => "woof i am a dog",
};

let fish: Animal[AnimalIds.fish] = {
  swim: () => undefined,
};






enum UserRole {
    Admin = "Admin",
    Moderator = "Moderator",
    User = "User",
}

interface User1 {
    name: string;
    role: UserRole;
    isActive: boolean;
}

const users: User1[] = [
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

function getActiveAdmins(users: User1[]): User1[] {
    return users.filter((user) => {
   return user.role === UserRole.Admin && user.isActive === true;
   
})
}