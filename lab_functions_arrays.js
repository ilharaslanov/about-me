// Лабораторна робота №11: Аналіз оцінок студента
// Масиви, цикли та функції

// ===== Завдання 1. Створення масиву =====

// Масив із 6 оцінок студента за 12-бальною шкалою
const grades = [10, 8, 12, 7, 9, 11];

// Виводимо всі оцінки за допомогою циклу for
console.log("Оцінки студента:");
for (let i = 0; i < grades.length; i++) {
  console.log("Оцінка " + (i + 1) + ": " + grades[i]);
}

// Загальна кількість оцінок
console.log("Загальна кількість оцінок: " + grades.length);
console.log("");

// ===== Завдання 2. Функція підрахунку середнього бала =====

function calculateAverage(grades) {
  let sum = 0;

  // Підраховуємо суму всіх оцінок
  for (let i = 0; i < grades.length; i++) {
    sum += grades[i];
  }

  // Середній бал — це сума, поділена на кількість оцінок
  const average = sum / grades.length;

  return average;
}

console.log("Середній бал студента: " + calculateAverage(grades));

// ===== Завдання 3. Функція пошуку найвищої оцінки =====

function findMaxGrade(grades) {
  // Спочатку вважаємо найвищою першу оцінку
  let maxGrade = grades[0];

  // Порівнюємо її з кожною наступною оцінкою
  for (let i = 1; i < grades.length; i++) {
    if (grades[i] > maxGrade) {
      maxGrade = grades[i];
    }
  }

  return maxGrade;
}

console.log("Найвища оцінка: " + findMaxGrade(grades));

// ===== Завдання 4. Функція підрахунку високих оцінок =====

function countHighGrades(grades) {
  let count = 0;

  // Перебираємо всі оцінки
  for (let i = 0; i < grades.length; i++) {
    // Високою вважається оцінка, яка більша або дорівнює 10
    if (grades[i] >= 10) {
      count++;
    }
  }

  return count;
}

console.log("Кількість високих оцінок: " + countHighGrades(grades));
console.log("");

// ===== Завдання 5. Виведення загального результату =====

function showResults(grades) {
  // Збираємо оцінки в один рядок через кому
  let gradesList = "";
  for (let i = 0; i < grades.length; i++) {
    gradesList += grades[i];
    if (i < grades.length - 1) {
      gradesList += ", ";
    }
  }

  // Викликаємо три попередні функції
  const average = calculateAverage(grades);
  const maxGrade = findMaxGrade(grades);
  const highGradesCount = countHighGrades(grades);

  console.log("===== АНАЛІЗ ОЦІНОК =====");
  console.log("");
  console.log("Оцінки студента: " + gradesList);
  console.log("Кількість оцінок: " + grades.length);
  console.log("Середній бал: " + average);
  console.log("Найвища оцінка: " + maxGrade);
  console.log("Кількість високих оцінок: " + highGradesCount);
  console.log("");
  console.log("=========================");
}

showResults(grades);
