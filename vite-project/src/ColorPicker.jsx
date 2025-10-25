import { useState, useEffect } from 'react';

const colors = [
  { name: "Red", hex: "#FF0000" },
  { name: "Green", hex: "#00FF00" },
  { name: "Blue", hex: "#0000FF" },
  { name: "Yellow", hex: "#FFFF00" },
  { name: "Cyan", hex: "#00FFFF" },
  { name: "Magenta", hex: "#FF00FF" },
];

function ColorPicker() {
  const [selectedColor, setSelectedColor] = useState({ hex: null, name: null });
  const [focusedIndex, setFocusedIndex] = useState(0);

  function handleClick(color) {
    setSelectedColor(color);
  }

  function handleMouseEnter(color) {
    setSelectedColor({ hex: color.hex, name: null });
  }

  function handleMouseLeave() {
    setSelectedColor({ hex: null, name: null });
  }

  function handleFocus(index) {
    setFocusedIndex(index);
  }

  function handleBlur() {
    // optional: keep this empty so we don’t lose focus when navigating
  }

  function handleKeyDown(e) {
    if (e.key === "ArrowRight") {
      setFocusedIndex((prev) => (prev + 1) % colors.length);
    } else if (e.key === "ArrowLeft") {
      setFocusedIndex((prev) => (prev - 1 + colors.length) % colors.length);
    } else if (e.key === " ") {
      setSelectedColor(colors[focusedIndex]);
    }
  }

  // 👇 This ensures visual focus updates on keyboard navigation
  useEffect(() => {
    const items = document.querySelectorAll(".color-item");
    if (items[focusedIndex]) {
      items[focusedIndex].focus();
      setSelectedColor(colors[focusedIndex]); // optional: update displayed color when moving
    }
  }, [focusedIndex]);

  return (
    <div className="color-picker">
      <h1>Color Picker</h1>
      <div className="color-list">
        {colors.map((color, index) => (
          <div
            key={index}
            className={`color-item ${focusedIndex === index ? 'focused' : ''}`}
            style={{ backgroundColor: color.hex }}
            onClick={() => handleClick(color)}
            onMouseEnter={() => handleMouseEnter(color)}
            onMouseLeave={handleMouseLeave}
            onFocus={() => handleFocus(index)}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            tabIndex={0}
          >
            {selectedColor.hex === color.hex && (
              <span className="color-code">{selectedColor.name || color.hex}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ColorPicker;
