// Custom Types, або типи даних користувача, — це
// потужний інструмент у TypeScript, що дозволяє вам
// визначати власні структури даних. Ми вже описували
// свої типи, але давайте зануримось в цю тему глибше

type Coordinate = [number, number];

type UserWithCoords = {
    id: number;
    name: string;
    coords: Coordinate;
}

const userWithCoords: UserWithCoords = {
    id: 1,
    name: "alice",
    coords: [10,20],
}