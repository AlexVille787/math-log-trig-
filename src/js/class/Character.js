export class Character {
  constructor(name, type) {
    if (typeof name !== "string" || name.length < 2 || name.length > 10) {
      throw new Error("Имя должно быть строкой длиной от 2 до 10 символов");
    }
    const validTypes = [
      "Bowman",
      "Swordsman",
      "Magician",
      "Daemon",
      "Undead",
      "Zombie",
    ];
    if (!validTypes.includes(type)) {
      throw new Error(`Тип должен быть одним из: ${validTypes.join(", ")}`);
    }
    this.name = name;
    this.type = type;
    this.health = 100;
    this.level = 1;
    this._attack = undefined;
    this.defence = undefined;
    this._stoned = false;
    this._distance = 1;
  }

  get stoned() {
    return this._stoned;
  }

  set stoned(value) {
    this._stoned = value;
  }

  get attack() {
    if (this._attack === undefined) {
      return undefined;
    }

    let attackPower = this._attack * (1 - (this._distance - 1) * 0.1);

    if (this._stoned) {
      attackPower -= Math.log2(this._distance) * 5;
    }

    return Math.round(attackPower);
  }

  set attack(value) {
    this._attack = value;
  }

  get distance() {
    return this._distance;
  }

  set distance(value) {
    if (typeof value !== "number" || value < 1 || value > 5) {
      throw new Error("Расстояние должно быть числом от 1 до 5");
    }
    this._distance = value;
  }
}
