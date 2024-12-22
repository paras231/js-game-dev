/**
 * a crash it game
 * drag and drop box on to kill the enemy
 */
import { boxes } from "./boxes";
import styles from "./crashit.module.css";
import { useState } from "react";
import { motion } from "framer-motion";
const CrashIt = () => {
  const [initialBoxes, setInitialBoxes] = useState(boxes);

  function handleDragStart(ev: DragEvent) {}

  function handleDragEnter(ev: DragEvent) {}

  return (
    <>
      <main>
        <div className={styles.box_list}>
          {initialBoxes.map((box) => {
            return (
              <motion.div
                whileHover={{
                  scale: 1.1,
                  transition: { duration: 0.7 },
                  background: "white",
                  color: "black",
                }}
                whileTap={{ scale: 0.9 }}
                draggable
                className={styles.box}
                key={box.id}
                onDrag={handleDragStart}
              >
                <span>{box.text}</span>
              </motion.div>
            );
          })}
        </div>
      </main>
    </>
  );
};

export default CrashIt;
