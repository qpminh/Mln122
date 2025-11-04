import React from "react";
import { useNavigate } from "react-router-dom";

export default function LocationPortal({ x, y, destination }) {
  const navigate = useNavigate();

  const handleClick = () => {
    document.body.style.opacity = "0";
    setTimeout(() => {
      navigate(destination);
      document.body.style.opacity = "1";
    }, 600);
  };

  return (
    <div
      onClick={handleClick}
      style={{
        position: "absolute",
        transform: `translate(${x}px, ${y}px)`,
        width: 48,
        height: 48,
        borderRadius: "50%",
        background: "rgba(255,255,255,0.2)",
        boxShadow: "0 0 15px rgba(0,255,100,0.8)",
        cursor: "pointer",
        transition: "all 0.3s ease-in-out",
      }}
    />
  );
}
