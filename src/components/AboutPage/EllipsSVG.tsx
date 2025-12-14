import React from "react";

interface DecorativeEllipseProps {
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  rotate?: number;
  opacity?: number;
}

const DecorativeEllipse: React.FC<DecorativeEllipseProps> = ({
  top,
  bottom,
  left,
  right,
  rotate = -50,
  opacity = 1,
}) => {
  return (
    <svg
      className="absolute z-20"
      style={{
        top,
        bottom,
        left,
        right,
        position: "absolute",
        transform: `rotate(${rotate}deg)`,
        opacity,
      }}
      width="68.57"
      height="85.85"
      viewBox="0 0 68.57 85.85"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse
        cx="34.28"
        cy="42.92"
        rx="24.28"
        ry="32.92"
        fill="none"
        stroke="#FFFFFF2E"
        strokeWidth="10"
        strokeDasharray="100 500"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default DecorativeEllipse;
