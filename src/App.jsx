import "./App.css";
import Counter from "./count";
import Players from "./player";
import Count from "./count";
function App() {
  function handleClick() {
    alert("hello word");
  }
  function handleBtn() {
    // alert("alart already");
  }
  const handleBtn4 = () => {
    // alert("arraw function click");
  };
  const handleBtn5 = (n) => {
    const sum = n + 10;
    alert(sum);
  };

  return (
    <>
    <Players></Players>
      <Counter></Counter>
      <div>
        <h1>hello react</h1>
        <button onClick={handleClick}>Onclick</button>
        <button onClick={handleBtn()}>click already</button>
        <button onClick={() => alert("click 3")}>click btn3</button>
        <button onClick={handleBtn4}>Arraw btn</button>
        <button onClick={() => handleBtn5(6)}>Clickbtn5</button>
      </div>
    </>
  );
}

export default App;
