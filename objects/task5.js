// Завдання 5: Масив об'єктів, цикл for...of і деструктуризація

const users = [
  { name: "Олена", email: "olena@example.com", age: 24 },
  { name: "Андрій", email: "andrii@example.com", age: 31 },
  { name: "Марія", email: "mariia@example.com", age: 19 },
];

// Перебираємо всі елементи масиву.
// Деструктуризація виконується прямо в заголовку циклу.
for (const { name, email, age } of users) {
  console.log("Ім'я: " + name + ", пошта: " + email + ", вік: " + age);
}
