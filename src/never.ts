


// Тип Never — це коли функція ніколи не закінчується та
// нічого не повертає. Часто тип never використовується
// для функцій, які завжди викидають вийняток або у
// нескінченних циклах.

function throwError(messange: string): never{
    throw new Error(messange)
}

function infiniteLoop(): never{
    while (true) {}
}