import { useState } from "react";

export default function Players() {
  const [player, setPlayer] = useState(0);
  const [six, setSixes] = useState(0);
  const [four, setFour] = useState(0);
  const [single, setSingle] = useState(0);
  const singleHandle = () => {
    const increseCount = player + 1;
    const increseSingle = single + 1;
    setSingle(increseSingle);

    setPlayer(increseCount);
  };
  const fourHandle = () => {
    const increaseFour = player + 4;
    setPlayer(increaseFour);
    const incresFountCount = four + 1;
    setFour(incresFountCount);
  };
  const handleSix = () => {
    const increseSix = player + 6;
    setPlayer(increseSix);
    const incresixes = six + 1;
    setSixes(incresixes);
  };
  return (
    <div>
      <h3>add bats score</h3>
      <h2>count : {player} </h2>
      <p>
        <small>six count: {six}</small>
      </p>
      <p>
        <small>four count : {four}</small>
      </p>
      <p>
        <small>signlebats : {single}</small>
      </p>
      {player > 50 && <p>Your score 50+</p>}
      <button onClick={singleHandle}>singlebat</button>
      <button onClick={fourHandle}>Four</button>
      <button onClick={handleSix}>Six</button>
    </div>
  );
}
