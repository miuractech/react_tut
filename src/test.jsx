import { useState } from "react";
import "./App.css";

const App = () => {
  const [color, setColor] = useState("black");
  const [count ,  setCount] = useState(0)
  console.log("the value of color is ",color)
  return (
    <div className="text-center">
      <h1>Hi from jsx</h1>
      <div style={{color:color}}>{count / 2}</div>
      <div className="flex justify-between px-10">
        <button onClick={()=>setCount(count-1)} className="bg-red-500 w-24 text-white rounded-2xl">-</button>
        <button onClick={()=>setCount(count+1)} className="bg-green-500 w-24 text-white rounded-2xl">+</button>
      </div>

        <button className="bg-green-500 text-white rounded-2xl" onClick={()=>setCount("green")} >turn green</button>
    </div>
  );
};

export default App;
