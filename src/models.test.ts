import { describe, expect, it } from "vitest";
import { Game } from "./models";
import { levels } from "./levels";

const countTiles = (level: string) => level.replace(/\n/g, "").length;

describe("Game", () => {
  it("initializes the first level from the level map", () => {
    const game = Game.create();
    game.initLevel();

    expect(game.level).toBe(0);
    expect(game.forest).toHaveLength(countTiles(levels[0]));
    expect(game.forest.filter(tree => !tree.isDead).length).toBeGreaterThan(0);
    expect(game.isCleared).toBe(false);
  });

  it("chops a tree and increments wood once it falls", () => {
    const game = Game.create();
    game.initLevel();
    const tree = game.forest.find(candidate => !candidate.isDead)!;

    tree.chop();

    expect(tree.isDead).toBe(true);
    expect(game.stats.wood).toBe(1);
  });

  it("ignores a second chop on a felled tree", () => {
    const game = Game.create();
    game.initLevel();
    const tree = game.forest.find(candidate => !candidate.isDead)!;

    tree.chop();
    tree.chop();

    expect(tree.isDead).toBe(true);
    expect(game.stats.wood).toBe(1);
  });

  it("keeps the door when the last tree is chopped twice", () => {
    const game = Game.create();
    game.initLevel();
    game.forest.forEach(tree => tree.chop());
    const door = game.forest.find(tree => tree.hasDoor)!;
    const wood = game.stats.wood;

    door.chop();

    expect(door.hasDoor).toBe(true);
    expect(door.isGone).toBe(false);
    expect(game.stats.wood).toBe(wood);
  });

  it("starts the next level", () => {
    const game = Game.create();
    game.initLevel();

    game.startNextLevel();

    expect(game.level).toBe(1);
    expect(game.forest).toHaveLength(countTiles(levels[1]));
  });
});
