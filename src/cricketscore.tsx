import {useState} from "react"
export default function CricketScore() {
    // const [time,setTime] = useState(getCurrentDate());
    // setInterval(() => {
    //   setTime(getCurrentDate());
    // }, 1000);
    // setInterval(() => {
    //   console.log(Math.sin(2));
    // }, 1000);
    const [name, setName] = useState("John");
    // const name = "John";
    return (
      <>
        <h1>{name}</h1>
        <br />
        <input
          className="border border-amber-600 border-solid"
          type="text"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />
        <button onClick={() => setName("jane")}>change to jane</button>
      </>
    );
  }
  
  
  export const getCurrentDate = () => {
    const date = new Date();
    return date.toLocaleString("IN");
  };
  