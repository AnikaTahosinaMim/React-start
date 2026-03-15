import { useState } from "react";

export default function Counter() {
  //   const [count, setCount] = useState(0);
  //   const handleClick = () => {
  //     const newCount = count + 3;
  //     setCount(newCount);
  //   };
  const [num, setNum] = useState(0);
  const handleCount = () => {
    const newNum = num + 1;
    setNum(newNum);
  };

  const divStyle = { color: "red", border: "2px solid green" };
  return (
    <div style={divStyle}>
      <h3>count: {num}</h3>
      <button onClick={handleCount}>add</button>
    </div>
  );
}
