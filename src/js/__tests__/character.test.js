import { Character } from "../class/Character";

describe("Character class", () => {
  test("Правильно создаётся объект с корректным именем и типом", () => {
    const character = new Character("Hero", "Bowman");
    expect(character.name).toBe("Hero");
  });

  test("Выбрасывает ошибку при имени короче 2 символов", () => {
    expect(() => new Character("A", "Bowman")).toThrow(
      "Имя должно быть строкой длиной от 2 до 10 символов",
    );
  });

  test("Выбрасывает ошибку при имени длиннее 10 символов", () => {
    expect(() => new Character("VeryLongName", "Bowman")).toThrow(
      "Имя должно быть строкой длиной от 2 до 10 символов",
    );
  });

  test("Выбрасывает ошибку при некорректном типе", () => {
    expect(() => new Character("Hero", "InvalidType")).toThrow(
      "Тип должен быть одним из: Bowman, Swordsman, Magician, Daemon, Undead, Zombie",
    );
  });

  test("Правильно устанавливает здоровье при создании", () => {
    const character = new Character("Hero", "Bowman");
    expect(character.health).toBe(100);
  });

  test("Правильно устанавливает уровень при создании", () => {
    const character = new Character("Hero", "Bowman");
    expect(character.level).toBe(1);
  });

  test("Правильно устанавливает защиту при создании", () => {
    const character = new Character("Hero", "Bowman");
    expect(character.defence).toBeUndefined();
  });

  test("Правильно устанавливает атаку при создании", () => {
    const character = new Character("Hero", "Bowman");
    expect(character._attack).toBeUndefined();
  });

  test("Правильно устанавливает расстояние по умолчанию", () => {
    const character = new Character("Hero", "Bowman");
    expect(character.distance).toBe(1);
  });

  test("Правильно устанавливает состояние дурмана по умолчанию", () => {
    const character = new Character("Hero", "Bowman");
    expect(character.stoned).toBe(false);
  });

  test("Геттер stoned возвращает корректное значение", () => {
    const character = new Character("Hero", "Bowman");
    character.stoned = true;
    expect(character.stoned).toBe(true);
  });

  test("Геттер distance возвращает корректное значение", () => {
    const character = new Character("Hero", "Bowman");
    character.distance = 3;
    expect(character.distance).toBe(3);
  });

  test("Сеттер distance выбрасывает ошибку при значении меньше 1", () => {
    const character = new Character("Hero", "Bowman");
    expect(() => {
      character.distance = 0;
    }).toThrow("Расстояние должно быть числом от 1 до 5");
  });

  test("Сеттер distance выбрасывает ошибку при значении больше 5", () => {
    const character = new Character("Hero", "Bowman");
    expect(() => {
      character.distance = 6;
    }).toThrow("Расстояние должно быть числом от 1 до 5");
  });

  test("Сеттер distance выбрасывает ошибку при нечисловом значении", () => {
    const character = new Character("Hero", "Bowman");
    expect(() => {
      character.distance = "2";
    }).toThrow("Расстояние должно быть числом от 1 до 5");
  });

  test("Геттер attack возвращает undefined для базового класса", () => {
    const character = new Character("Hero", "Bowman");
    expect(character.attack).toBeUndefined();
  });

  test("Геттер attack возвращает корректное значение без дурмана для Daemon", () => {
    const daemon = new Character("Alex", "Daemon");
    daemon._attack = 10;
    daemon.defence = 40;
    daemon.distance = 2;
    expect(daemon.attack).toBe(9);
  });

  test("Геттер attack возвращает корректное значение с дурманом для Daemon", () => {
    const daemon = new Character("Alex", "Daemon");
    daemon._attack = 10;
    daemon.defence = 40;
    daemon.distance = 2;
    daemon.stoned = true;
    expect(daemon.attack).toBe(4);
  });

  test("Геттер attack возвращает корректное значение на расстоянии 1 без дурмана", () => {
    const daemon = new Character("Alex", "Daemon");
    daemon._attack = 10;
    daemon.defence = 40;
    daemon.distance = 1;
    expect(daemon.attack).toBe(10);
  });

  test("Геттер attack возвращает корректное значение на расстоянии 1 с дурманом", () => {
    const daemon = new Character("Alex", "Daemon");
    daemon._attack = 10;
    daemon.defence = 40;
    daemon.distance = 1;
    daemon.stoned = true;
    expect(daemon.attack).toBe(10);
  });

  test("Геттер attack возвращает корректное значение на расстоянии 5 без дурмана", () => {
    const daemon = new Character("Alex", "Daemon");
    daemon._attack = 10;
    daemon.defence = 40;
    daemon.distance = 5;
    expect(daemon.attack).toBe(6);
  });

  test("Геттер attack возвращает корректное значение на расстоянии 5 с дурманом", () => {
    const daemon = new Character("Alex", "Daemon");
    daemon._attack = 10;
    daemon.defence = 40;
    daemon.distance = 5;
    daemon.stoned = true;
    expect(daemon.attack).toBe(-6);
  });

  test("Сеттер attack устанавливает значение атаки", () => {
    const character = new Character("Hero", "Bowman");
    character.attack = 50;
    expect(character._attack).toBe(50);
  });
});
