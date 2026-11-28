import { createRoot } from "react-dom/client";
import App from "./App";
import { onPatch, onSnapshot } from "mobx-state-tree";
import { Game } from "./models";
import "./index.css";

const STORAGE_KEY = "lumber-jack";

let initialState;

const storedState = localStorage.getItem(STORAGE_KEY);
if (storedState) {
  const json = JSON.parse(storedState);
  if (Game.is(json)) initialState = json;
}

const game = Game.create(initialState);

game.initLevel();

onSnapshot(game, snapshot => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
});

if (import.meta.env.DEV) {
  onPatch(game, patch => {
    console.log(patch);
  });
}

createRoot(document.getElementById("root")!).render(<App game={game} />);
