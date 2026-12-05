// Лабораторна робота №14: робота з DOM та обробка подій

// ===== Завдання 2. Динамічна зміна тексту =====

const title = document.getElementById("title");
const changeTextBtn = document.getElementById("changeTextBtn");

changeTextBtn.addEventListener("click", function () {
  // Змінюємо текст заголовка
  title.textContent = "Текст змінено за допомогою JavaScript!";

  // Змінюємо колір тексту
  title.style.color = "#7c3aed";

  // Змінюємо розмір шрифту
  title.style.fontSize = "30px";
});

// ===== Завдання 3. Поле введення та валідація =====

const nameInput = document.getElementById("nameInput");
const greetBtn = document.getElementById("greetBtn");
const clearBtn = document.getElementById("clearBtn");
const result = document.getElementById("result");

// Показує повідомлення: успішне — зеленим, помилку — червоним
function showMessage(text, isError) {
  result.textContent = text;
  result.classList.remove("success", "error");

  if (isError) {
    result.classList.add("error");
  } else {
    result.classList.add("success");
  }
}

// Перевіряє введене ім'я та виводить привітання або помилку
function greet() {
  // trim() прибирає пробіли на початку і в кінці рядка
  const name = nameInput.value.trim();

  if (name === "") {
    showMessage("Помилка: введіть, будь ласка, своє ім'я.", true);
  } else {
    showMessage("Привіт, " + name + "!", false);
  }
}

greetBtn.addEventListener("click", greet);

// Привітатися можна також клавішею Enter у полі введення
nameInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    greet();
  }
});

// Очищає поле введення та повідомлення
clearBtn.addEventListener("click", function () {
  nameInput.value = "";
  result.textContent = "";
  result.classList.remove("success", "error");
  nameInput.focus();
});
