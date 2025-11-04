// GameLoop.jsx
import { useTick } from "@pixi/react";

export default function GameLoop({ update }) {
  useTick((delta) => update(delta));
  return null;
}
