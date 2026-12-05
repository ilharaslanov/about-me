// Лабораторна робота №13: консольна гра «Битва з монстром»

// ===== Дані гри =====

// Гравець
const player = {
  name: "Герой",
  health: 100,
  attackPower: 20,
};

// Монстр
const monster = {
  name: "Гоблін",
  health: 80,
  attackPower: 15,
};

// Предмети гравця
const inventory = ["меч", "щит", "зілля здоров'я"];

// Скільки здоров'я відновлює зілля і коли герой його п'є
const POTION_HEAL = 30;
const LOW_HEALTH = 60;

// ===== Функції =====

// Гравець атакує монстра
function attack() {
  monster.health -= player.attackPower;

  // Здоров'я не може бути від'ємним
  if (monster.health < 0) {
    monster.health = 0;
  }

  console.log(player.name + " атакує монстра!");
  console.log("Здоров'я монстра: " + monster.health + " HP");
}

// Монстр атакує гравця
function monsterAttack() {
  player.health -= monster.attackPower;

  if (player.health < 0) {
    player.health = 0;
  }

  console.log("Монстр атакує героя!");
  console.log("Здоров'я героя: " + player.health + " HP");
}

// Виводить поточний стан гравця і монстра
function showStatus() {
  console.log("Гравець: " + player.name);
  console.log("Здоров'я: " + player.health + " HP");
  console.log("");
  console.log("Монстр: " + monster.name);
  console.log("Здоров'я: " + monster.health + " HP");
}

// Виводить предмети гравця з коротким описом
function showInventory() {
  console.log("Інвентар:");

  for (let i = 0; i < inventory.length; i++) {
    let description;

    switch (inventory[i]) {
      case "меч":
        description = "зброя героя";
        break;
      case "щит":
        description = "захист героя";
        break;
      case "зілля здоров'я":
        description = "відновлює " + POTION_HEAL + " HP";
        break;
      default:
        description = "невідомий предмет";
    }

    console.log(i + 1 + ". " + inventory[i] + " — " + description);
  }
}

// Герой п'є зілля здоров'я, після чого воно зникає з інвентаря
function usePotion() {
  const potionIndex = inventory.indexOf("зілля здоров'я");

  inventory.splice(potionIndex, 1);
  player.health += POTION_HEAL;

  console.log(player.name + " випиває зілля здоров'я!");
  console.log("Здоров'я героя: " + player.health + " HP");
}

// ===== Хід гри =====

console.log("Гра «Битва з монстром»");
console.log("");
showStatus();
console.log("");
showInventory();

let round = 1;

// Битва триває, поки обидва учасники живі
while (player.health > 0 && monster.health > 0) {
  console.log("");
  console.log("=== Раунд " + round + " ===");

  attack();

  // Якщо монстра переможено, він уже не атакує
  if (monster.health <= 0) {
    break;
  }

  console.log("");
  monsterAttack();

  // Якщо здоров'я мало і в інвентарі є зілля, герой його п'є
  if (
    player.health > 0 &&
    player.health <= LOW_HEALTH &&
    inventory.includes("зілля здоров'я")
  ) {
    console.log("");
    usePotion();
  }

  round++;
}

// ===== Результат битви =====

console.log("");
console.log("=== Підсумок ===");
showStatus();
console.log("");

if (monster.health <= 0) {
  console.log("🏆 Перемога!");
  console.log(player.name + " переміг монстра!");
} else {
  console.log("💀 Поразка!");
  console.log("Монстр " + monster.name + " переміг героя.");
}
