import React, { useState } from "react";
import { HexColorPicker } from "react-colorful";
// import "./styles.css"; // Optional styling

const MultiColorPicker = () => {
  const [colors, setColors] = useState(["#ff0000", "#00ff00", "#0000ff"]);
  const [activeIndex, setActiveIndex] = useState(null);

  const handleColorChange = (index, newColor) => {
    const updatedColors = [...colors];
    updatedColors[index] = newColor;
    setColors(updatedColors);
  };

  const addColor = () => {
    setColors([...colors, "#ffffff"]);
  };

  const removeColor = (index) => {
    const updatedColors = colors.filter((_, i) => i !== index);
    setColors(updatedColors);
    if (activeIndex === index) setActiveIndex(null);
  };

  return (
    <div>
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        {colors.map((color, index) => (
          <div key={index} style={{ position: "relative" }}>
            <div
              onClick={() => setActiveIndex(index === activeIndex ? null : index)}
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                backgroundColor: color,
                border: "2px solid #ccc",
                cursor: "pointer",
              }}
            />
            {activeIndex === index && (
              <div style={{ position: "absolute", top: "50px", zIndex: 1 }}>
                <HexColorPicker
                  color={color}
                  onChange={(newColor) => handleColorChange(index, newColor)}
                />
              </div>
            )}
            <button
              onClick={() => removeColor(index)}
              style={{
                position: "absolute",
                top: "-8px",
                right: "-8px",
                background: "red",
                color: "white",
                borderRadius: "50%",
                width: "18px",
                height: "18px",
                fontSize: "10px",
                border: "none",
                cursor: "pointer",
              }}
            >
              ×
            </button>
          </div>
        ))}
        <button onClick={addColor} style={{ borderRadius: "50%", width: "40px", height: "40px" }}>
          +
        </button>
      </div>
    </div>
  );
};

export default MultiColorPicker;
