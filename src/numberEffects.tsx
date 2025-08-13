import { useEffect, useState } from "react";

export default function App() {
  const [number, setNumber] = useState("0");
  const [squaredNumber, setSquaredNumber] = useState("0");
  const [cubedNumber, setCubedNumber] = useState("0")
  const [noOfLetters,setNoOfLetters] = useState(0)
  // console.log("number is ",number)
  // console.log("squared number is ", squaredNumber)

  useEffect(()=>{
      setSquaredNumber(number + 0)
  },[number])
  useEffect(()=>{
    setCubedNumber(number + "00")
  },[number])
useEffect(()=>{
  setNoOfLetters(number.length)
},[number])
  return (
    <div className="flex items-center justify-center h-screen flex-col">
      <div className="flex gap-3">
        <label htmlFor="input-number">Number</label>
        <input
          type="text"
          id="input-number"
          className="border border-gray-600 border-solid bg-gray-400"
          value={number}
          onChange={(e)=>setNumber(e.target.value)}
        />
      </div>
      <div>
        the tens of the number is {squaredNumber}
      </div>
      <div>
        the hundreds of the number is {cubedNumber}
      </div>
      <div>
        number of letters : {noOfLetters}
      </div>
    </div>
  );
}
