// Завдання 1: Визначення рівня успішності студента

// Середня оцінка студента (від 0 до 100)
const averageGrade = 85;

// Визначаємо рівень успішності за допомогою конструкції if else
if (averageGrade < 0 || averageGrade > 100) {
  console.log("Помилка: оцінка має бути від 0 до 100");
} else if (averageGrade < 60) {
  console.log("Незадовільно");
} else if (averageGrade <= 70) {
  console.log("Задовільно");
} else if (averageGrade <= 80) {
  console.log("Добре");
} else if (averageGrade <= 90) {
  console.log("Дуже добре");
} else {
  console.log("Відмінно");
}
