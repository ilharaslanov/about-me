// Завдання 1: Оголошення змінних для примітивних типів

// Рядок (string)
const fullName = "Ільгар Асланов";

// Число (number)
const birthYear = 1997;

// Булеве значення (boolean)
const isStudent = true;

// null — значення навмисно відсутнє
const middleName = null;

// undefined — змінну оголошено, але значення не присвоєно
let phoneNumber;

console.log("Рядок:", fullName, "| тип:", typeof fullName);
console.log("Число:", birthYear, "| тип:", typeof birthYear);
console.log("Булеве значення:", isStudent, "| тип:", typeof isStudent);
// typeof null повертає "object" — це відома особливість JavaScript
console.log("null:", middleName, "| тип:", typeof middleName);
console.log("undefined:", phoneNumber, "| тип:", typeof phoneNumber);
