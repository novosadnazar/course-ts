const martix: number[][] = [
    [1, 3, 4],
    [5, 6, 7],
    [9,0,9]
] 

export const test = martix[1][2]


// const friends: {name: string, age: number, avatar: string}[] = [
//   {
//     name: "nazar",
//     age: 15,
//     avatar: "photo",
//   },
//   {
//     name: "stas",
//     age: 21,
//     avatar: "photo",
//   },
// ];


type Friend = {
    name: string,
    age: number,
    avatar: string
}

const friends: Friend[] = [
  {
    name: "nazar",
    age: 15,
    avatar: "photo",
  },
  {
    name: "stas",
    age: 21,
    avatar: "photo",
  },
];