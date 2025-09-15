import { useState } from "react";
import ColorBoxDisplay from "./ColorBoxDisplay";

const ColorPicker = () => {
  const [color, setColor] = useState("white");
  
  const colors = [
    { name: "Đỏ", value: "red" },
    { name: "Xanh", value: "green" },
    { name: "Vàng", value: "yellow" },
  ];

  return (
    <div>
      {colors.map((c) => (
        <button key={c.value} onClick={() => setColor(c.value)}>
          {c.name}
        </button>
      ))}
      <ColorBoxDisplay color={color}/>
    </div>
  );
};

export default ColorPicker;
