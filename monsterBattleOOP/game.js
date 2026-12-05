// Консольна гра «Битва з монстром» — версія з використанням ООП
// Рефакторинг лабораторної роботи №13: логіка гри не змінилася,
// функції перетворено на методи класів.

// Скільки здоров'я відновлює зілля і коли герой його п'є
const POTION_HEAL = 30;
const LOW_HEALTH = 60;
const POTION = "зілля здоров'я";

// ===== Батьківський клас: спільні властивості та поведінка персонажів =====

class Character {
  // Приватна властивість: змінити здоров'я можна лише методами класу
  #health;

  constructor(name, health, attackPower, role, targetLabel) {
    this.name = name;
    this.#health = health;
    this.attackPower = attackPower;
    this.role = role; // як персонажа названо у статусі: «Гравець», «Монстр»
    this.targetLabel = targetLabel; // як його названо, коли він є ціллю: «героя», «монстра»
  }

  // Здоров'я можна прочитати, але не можна присвоїти ззовні
  get health() {
    return this.#health;
  }

  // Як персонажа названо, коли він атакує
  get attackerName() {
    return this.name;
  }

  // Зменшує здоров'я персонажа
  takeDamage(amount) {
    this.#health -= amount;

    // Здоров'я не може бути від'ємним
    if (this.#health < 0) {
      this.#health = 0;
    }
  }

  // Відновлює здоров'я персонажа
  heal(amount) {
    this.#health += amount;
  }

  // Перевіряє, чи персонаж ще живий
  isAlive() {
    return this.#health > 0;
  }

  // Атакує іншого персонажа
  attack(target) {
    target.takeDamage(this.attackPower);

    console.log(this.attackerName + " атакує " + target.targetLabel + "!");
    console.log("Здоров'я " + target.targetLabel + ": " + target.health + " HP");
  }

  // Виводить поточний стан персонажа
  showStatus() {
    console.log(this.role + ": " + this.name);
    console.log("Здоров'я: " + this.health + " HP");
  }
}

// ===== Гравець =====

class Player extends Character {
  constructor(name) {
    super(name, 100, 20, "Гравець", "героя");
    this.inventory = ["меч", "щит", POTION];
  }

  // Виводить предмети гравця з коротким описом
  showInventory() {
    console.log("Інвентар:");

    for (let i = 0; i < this.inventory.length; i++) {
      let description;

      switch (this.inventory[i]) {
        case "меч":
          description = "зброя героя";
          break;
        case "щит":
          description = "захист героя";
          break;
        case POTION:
          description = "відновлює " + POTION_HEAL + " HP";
          break;
        default:
          description = "невідомий предмет";
      }

      console.log(i + 1 + ". " + this.inventory[i] + " — " + description);
    }
  }

  // Чи варто зараз пити зілля: герой живий, здоров'я мало, зілля є
  needsPotion() {
    return (
      this.isAlive() &&
      this.health <= LOW_HEALTH &&
      this.inventory.includes(POTION)
    );
  }

  // Герой п'є зілля здоров'я, після чого воно зникає з інвентаря
  usePotion() {
    const potionIndex = this.inventory.indexOf(POTION);

    this.inventory.splice(potionIndex, 1);
    this.heal(POTION_HEAL);

    console.log(this.name + " випиває зілля здоров'я!");
    console.log("Здоров'я героя: " + this.health + " HP");
  }
}

// ===== Монстр =====

class Monster extends Character {
  constructor(name) {
    super(name, 80, 15, "Монстр", "монстра");
  }

  // Під час атаки монстра названо не на ім'я, а словом «Монстр»
  get attackerName() {
    return this.role;
  }
}

// ===== Хід гри =====

const player = new Player("Герой");
const monster = new Monster("Гоблін");

console.log("Гра «Битва з монстром»");
console.log("");
player.showStatus();
console.log("");
monster.showStatus();
console.log("");
player.showInventory();

let round = 1;

// Битва триває, поки обидва персонажі живі
while (player.isAlive() && monster.isAlive()) {
  console.log("");
  console.log("=== Раунд " + round + " ===");

  player.attack(monster);

  // Якщо монстра переможено, він уже не атакує
  if (!monster.isAlive()) {
    break;
  }

  console.log("");
  monster.attack(player);

  if (player.needsPotion()) {
    console.log("");
    player.usePotion();
  }

  round++;
}

// ===== Результат битви =====

console.log("");
console.log("=== Підсумок ===");
player.showStatus();
console.log("");
monster.showStatus();
console.log("");

if (player.isAlive()) {
  console.log("🏆 Перемога!");
  console.log(player.name + " переміг монстра!");
} else {
  console.log("💀 Поразка!");
  console.log("Монстр " + monster.name + " переміг героя.");
}
