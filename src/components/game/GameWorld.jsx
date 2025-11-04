import React, { Component, useState, useEffect } from "react";
import { TileMap } from "react-game-kit";
import Character from "./Character";
import LocationPortal from "./LocationPortal";
import Matter from "matter-js";
import { motion, AnimatePresence } from "framer-motion";

export default class GameWorld extends Component {
  state = {
    offsetX: 0,
    offsetY: 0,
    hint: null,
  };

  physicsInit = (engine) => {
    const ground = Matter.Bodies.rectangle(512, 550, 1024, 50, { isStatic: true });
    Matter.World.add(engine.world, [ground]);
  };

  portals = [
    { x: 700, y: 450, destination: "/forest", label: "Enter Forest" },
    { x: 200, y: 450, destination: "/castle", label: "Enter Castle" },
  ];

  updateCamera = (characterPos) => {
    const offsetX = Math.min(Math.max(characterPos.x - 512, 0), 1024);
    const offsetY = Math.min(Math.max(characterPos.y - 288, 0), 576);
    this.setState({ offsetX, offsetY });

    // Check for proximity hint
    const nearPortal = this.portals.find(
      (p) => Math.hypot(characterPos.x - p.x, characterPos.y - p.y) < 80
    );
    this.setState({ hint: nearPortal ? nearPortal.label : null });
  };

  render() {
    const tileMap = {
      columns: 32,
      rows: 18,
      layers: [
        new Array(32 * 18).fill(0).map((_, i) => (i % 32 === 0 || i % 32 === 31 ? 1 : 0)),
      ],
    };

    return (
      <div style={{ position: "relative", width: 1024, height: 576, overflow: "hidden" }}>
        <TileMap
          src="https://i.imgur.com/B5fDq1P.png"
          tileSize={32}
          columns={tileMap.columns}
          rows={tileMap.rows}
          layers={tileMap.layers}
          style={{
            transform: `translate(${-this.state.offsetX}px, ${-this.state.offsetY}px)`,
            transition: "transform 0.1s linear",
          }}
        />

        <Character onMove={this.updateCamera} />

        {this.portals.map((p, i) => (
          <LocationPortal key={i} x={p.x} y={p.y} destination={p.destination} />
        ))}

        <AnimatePresence>
          {this.state.hint && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              style={{
                position: "absolute",
                bottom: 20,
                left: "50%",
                transform: "translateX(-50%)",
                background: "rgba(255,255,255,0.9)",
                padding: "10px 20px",
                borderRadius: 12,
                fontWeight: "bold",
                color: "#333",
                boxShadow: "0 0 10px rgba(0,0,0,0.3)",
              }}
            >
              {this.state.hint}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
}
