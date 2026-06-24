import { Character } from "./Character";

export class Daemon extends Character {
  constructor(name) {
    super(name, "Daemon");
    this._attack = 10;
    this.defence = 40;
  }
}
