import { useState, FC } from "react";
import "./App.css";

/**
 * Props for the App component.
 * Currently, App does not accept any props.
 */
export interface AppProps {}

/**
 * Main application component.
 *
 * Displays a counter and allows incrementing/decrementing the value.
 * Also displays the value in a color specified by the `color` state.
 *
 * @remarks
 * - The color state is currently not updated by any UI interaction.
 * - The "turn green" button is incorrectly setting count to a string, which will cause a type error.
 *
 * @returns {JSX.Element} The rendered App component.
 */
const App: FC<AppProps> = () => {
  /** The color used for the counter display text. */
  const [color, setColor] = useState<string>("black");

  /** The current count value. */
  const [count, setCount] = useState<number>(0);

  console.log("the value of color is ", color);

  return (
    <div className="text-center">
      <h1>Hi from jsx</h1>
      <div style={{ color }}>{count / 2}</div>
      <div className="flex justify-between px-10">
        <button
          onClick={() => setCount(count - 1)}
          className="bg-red-500 w-24 text-white rounded-2xl"
        >
          -
        </button>
        <button
          onClick={() => setCount(count + 1)}
          className="bg-green-500 w-24 text-white rounded-2xl"
        >
          +
        </button>
      </div>
      {/* 
        The following button is intended to change the color, 
        but currently sets count to a string, which is a type error.
        To change the color, use: onClick={() => setColor("green")}
      */}
      <button
        className="bg-green-500 text-white rounded-2xl"
        onClick={() => setColor("green")}
      >
        turn green
      </button>
    </div>
  );
};

export default App;
