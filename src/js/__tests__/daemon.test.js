import { Daemon } from "../class/Daemon";

describe("Daemon class", () => {
  test("Правильно создаётся объект Daemon", () => {
    const daemon = new Daemon("Azazel");
    const correct = {
      _attack: 10,
      defence: 40,
      health: 100,
      level: 1,
      name: "Azazel",
      type: "Daemon",
      _stoned: false,
      _distance: 1,
    };
    expect(daemon).toEqual(correct);
  });
});
