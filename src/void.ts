function logMessenge(messange: string): void {
    console.log(messange);
//     Тип void у TypeScript використовується для позначення
// відсутності будь-якого типу взагалі, і зазвичай
// використовується як тип функцій, що повертається, в
// якому функції не повертають значення.
}

logMessenge("hello world!");

function doSomething(callback: () => void) {
    callback()
}

doSomething(() => {
    console.log("callback function");
    
})