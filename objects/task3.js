// Завдання 3: Об'єднання об'єктів за допомогою оператора spread

const car1 = {
  brand: "Toyota",
  model: "Corolla",
  year: 2015,
};

const car2 = {
  brand: "Volkswagen",
  model: "Golf",
  owner: "Ільгар Асланов",
};

// Копіюємо всі властивості car1 і car2 в об'єкт car3.
// Якщо властивості мають однакові назви (brand, model),
// залишається значення з останнього об'єкта, тобто з car2.
const car3 = { ...car1, ...car2 };

// Виводимо об'єкт car3 у консоль
console.log(car3);
