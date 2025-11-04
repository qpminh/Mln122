import { motion } from "framer-motion";
import { Sprite } from "react-game-kit";

export default function PlayerCharacter({ position }) {
  return (
    <motion.div
      className="absolute"
      animate={{ left: position.x, top: position.y }}
      transition={{ duration: 0.8 }}
    >
      <Sprite
        src="https://cdn-icons-png.flaticon.com/512/235/235430.png"
        style={{ width: 60, height: 60 }}
      />
    </motion.div>
  );
}
