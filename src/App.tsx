import React from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { observer } from "mobx-react";
import * as Buttons from "./components/Buttons";
import { IGame } from "./models";
import "./App.css";

const containerVariants: Variants = {
  enter: { transition: { staggerChildren: 0.01, staggerDirection: -1 } },
  exit: {}
};

const treeVariants: Variants = {
  enter: (delay: number) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.3, delay }
  }),
  exit: { y: -100, opacity: 0, transition: { duration: 0.3 } }
};

interface Props {
  game: IGame;
}

const App: React.FC<Props> = ({ game }) => {
  return (
    <main>
      <AnimatePresence>
        <motion.div
          initial="exit"
          animate="enter"
          exit="exit"
          variants={containerVariants}
          key={game.level}
        >
          {game.forest.map((tree, index) => (
            <span
              className={`tree-slot${tree.isDead ? " exiting" : ""}`}
              key={index}
            >
              <AnimatePresence>
                {tree.isGone ? (
                  <Buttons.Nothing key="gone" />
                ) : tree.isDead && tree.hasDoor ? (
                  <Buttons.Door
                    startNextLevel={game.startNextLevel}
                    key="door"
                  />
                ) : tree.isDead ? (
                  <Buttons.Stump tree={tree} key="stump" />
                ) : (
                  <motion.span
                    className="animated-tree"
                    initial="exit"
                    animate="enter"
                    custom={(game.forest.length - 1 - index) * 0.01}
                    variants={treeVariants}
                    exit="exit"
                    key="tree"
                  >
                    <Buttons.Tree tree={tree} />
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          ))}
        </motion.div>
      </AnimatePresence>
      <Buttons.Jack level={game.level} />
      <Buttons.Stats wood={game.stats.wood} />
    </main>
  );
};

export default observer(App);
