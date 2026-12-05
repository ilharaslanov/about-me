// Завдання 4: Додавання та видалення властивостей об'єкта

const person = {
  firstName: "Ільгар",
  lastName: "Асланов",
  age: 29,
};

// Додаємо властивість email
person.email = "ilhar.aslanov@example.com";

// Видаляємо властивість age
delete person.age;

// Виводимо оновлений об'єкт у консоль
console.log(person);
