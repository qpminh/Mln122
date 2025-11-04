// Character.jsx
import { Sprite, useTick } from "@pixi/react";
import { useState } from "react";

export default function Character({ image, targetPos }) {
  const [pos, setPos] = useState({ x: 100, y: 400 });

  useTick(() => {
    const dx = targetPos.x - pos.x;
    const dy = targetPos.y - pos.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 1) {
      setPos({ x: pos.x + dx * 0.15, y: pos.y + dy * 0.15 }); // easing mượt
    }
  });

  return <Sprite image={image} x={pos.x} y={pos.y} anchor={0.5} width={60} height={60} />;
}
