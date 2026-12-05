// Завдання 1.3: Об'єм циліндра

// Радіус циліндра
const radius = 3;

// Висота циліндра
const height = 10;

// Об'єм циліндра за формулою π * radius^2 * height
const cylinderVolume = Math.PI * radius ** 2 * height;

// Результат округлено до 2 знаків після крапки
console.log("Радіус циліндра:", radius);
console.log("Висота циліндра:", height);
console.log("Об'єм циліндра:", cylinderVolume.toFixed(2));
