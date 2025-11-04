import { Stage, Sprite } from "react-game-kit";

export default function StageWrapper({ width = 1200, height = 600, children }) {
  return (
    <Stage width={width} height={height} className="bg-[#e5d3a1] relative overflow-hidden">
      {/* Map background */}
      <Sprite
        repeat
        src="https://cdn.pixabay.com/photo/2020/06/01/22/28/fantasy-map-5248762_1280.jpg"
        scale={1.2}
        state={0}
        steps={[0]}
      />
      {children}
    </Stage>
  );
}
