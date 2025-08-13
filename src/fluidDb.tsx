import { NumberFormatter, Select, Slider, Text } from "@mantine/core";
import { useEffect, useState } from "react";

export default function FluidDB() {
  const [density, setDensity] = useState(0.65);
  const [velocity, setVelocity] = useState(450);
  const [dragCoeff, setDragCoeff] = useState(0.03);
  const [area, setArea] = useState(1000);
  const [drag, setDrag] = useState(0);

  // styles
  const [desnityColor, setDensityColor] = useState("green");
  const [velocityColor, setVelocityColor] = useState("green");
  const [dragCoeffColor, setdragCoeffColor] = useState("green");
  const [areaColor, setAreaColor] = useState("green");
  const [dragColor, setDragColor] = useState("green");

  useEffect(() => {
    const newDrag = 0.5 * density * velocity * velocity * dragCoeff * area;
    setDrag(newDrag);
  }, [density, velocity, dragCoeff, area]);

  useEffect(() => {
    let interval: any;
    if (density > 1.1 || density < 0.35) {
      setDensityColor("red");
      interval = setInterval(() => {
        generateBeep();
      }, 500);
    } else if (
      (density > 1 && density <= 1.1) ||
      (density > 0.35 && density <= 0.45)
    ) {
      clearInterval(interval);
      interval = setInterval(() => {
        generateBeep();
      }, 2000);
      setDensityColor("yellow");
    } else {
      clearInterval(interval);
      setDensityColor("green");
    }
    return () => clearInterval(interval);
  }, [density]);

  useEffect(() => {
    let interval: any;
    if (velocity > 900 || velocity < 200) {
      setVelocityColor("red");
      interval = setInterval(() => {
        generateBeep();
      }, 500);
    } else if (
      (velocity > 850 && velocity <= 900) ||
      (velocity > 200 && velocity <= 250)
    ) {
      clearInterval(interval);
      interval = setInterval(() => {
        generateBeep();
      }, 2000);
      setVelocityColor("yellow");
    } else {
      clearInterval(interval);
      setVelocityColor("green");
    }
    return () => clearInterval(interval);
  }, [velocity]);

  useEffect(() => {
    let interval: any;
    if (area > 1750 || area < 200) {
      setAreaColor("red");
      interval = setInterval(() => {
        generateBeep();
      }, 500);
    } else if ((area > 1600 && area <= 1750) || (area > 200 && area <= 300)) {
      clearInterval(interval);
      interval = setInterval(() => {
        generateBeep();
      }, 2000);
      setAreaColor("yellow");
    } else {
      clearInterval(interval);
      setAreaColor("green");
    }
    return () => clearInterval(interval);
  }, [area]);

  useEffect(() => {
    let interval: any;
    if (drag > 6000000 || drag < 50000) {
      setDragColor("red");
      interval = setInterval(() => {
        generateBeep();
      }, 500);
    } else if (
      (drag > 5500000 && drag <= 6000000) ||
      (drag > 50000 && drag <= 60000)
    ) {
      clearInterval(interval);
      interval = setInterval(() => {
        generateBeep();
      }, 2000);
      setDragColor("yellow");
    } else {
      clearInterval(interval);
      setDragColor("green");
    }
    return () => clearInterval(interval);
  }, [drag]);

  console.log(density, velocity, dragCoeff, area);
  return (
    <div className="text-center">
      <div className="flex max-w-2xl items-center mx-auto gap-4 justify-center p-10">
        <div>
          <h1 className="text-2xl font-bold">Rocket Dashboard</h1>
        </div>
        <div>
          <img
            className="w-24"
            src="https://img.etimg.com/thumb/width-1200,height-1200,imgsize-92737,resizemode-75,msid-58646584/news/science/gslv-mark-iii-launch-planned-for-june-first-week-isro-chairman.jpg"
            alt=""
          />
        </div>
      </div>
      {/* Drag force - prop - density, velocity, drag coefficent, area
      drag force &lt; 75000 N */}
      <h1 className="text-3xl font-bold flex items-center justify-center gap-4">
        <span className="text-xl"> Drag Force</span>{" "}
        <NumberFormatter thousandSeparator="," value={drag} decimalScale={2} />
        <div
          className="w-6 h-6 rounded-2xl"
          style={{ backgroundColor: dragColor }}
        ></div>
      </h1>
      {/* <div >
        <label htmlFor="density"> density</label>
        <input type="range" id="density" min={1} max={2} step={0.05} />
      </div> */}
      <div className="grid grid-cols-2 text-center p-4 gap-6">
        <div>
          <Text>Density</Text>
          <Slider
            value={density}
            onChange={(e) => setDensity(e)}
            min={0.25}
            max={1.25}
            step={0.01}
          />
        </div>
        <div className="flex items-center gap-4 justify-center ">
          Status
          <div
            style={{ backgroundColor: desnityColor }}
            className="w-4 h-4 rounded-3xl"
          ></div>
        </div>
        <div>
          <Text>Velocity</Text>
          <Slider
            value={velocity}
            onChange={(e) => setVelocity(e)}
            min={50}
            max={1000}
            step={5}
          />
        </div>
        <div className="flex items-center gap-4 justify-center ">
          Status
          <div
            style={{ backgroundColor: velocityColor }}
            className="w-4 h-4 rounded-3xl"
          ></div>
        </div>
        <div>
          <Select
            label="Drag Coefficient"
            data={[
              "0.01",
              "0.02",
              "0.03",
              "0.035",
              "0.04",
              "0.045",
              "0.05",
              "0.055",
              "0.06",
              "0.065",
            ]}
            onChange={(e) => setDragCoeff(parseFloat(e || "0"))}
            value={dragCoeff.toString()}
          />
        </div>
        <div className="flex items-center gap-4 justify-center ">
          Status
          <div
            style={{ backgroundColor: dragCoeffColor }}
            className="w-4 h-4 rounded-3xl"
          ></div>
        </div>
        <div>
          <Text>Area</Text>
          <Slider
            value={area}
            onChange={(e) => setArea(e)}
            min={100}
            max={2000}
            step={5}
          />
        </div>
        <div className="flex items-center gap-4 justify-center ">
          Status
          <div
            style={{ backgroundColor: areaColor }}
            className="w-4 h-4 rounded-3xl"
          ></div>
        </div>
      </div>
    </div>
  );
}

function generateBeep(frequency = 990, duration = 0.1, volume = 0.5) {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.type = "sine"; // You can change this to 'square', 'sawtooth', 'triangle'
  oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime); // Frequency in Hz
  gainNode.gain.setValueAtTime(volume, audioContext.currentTime); // Volume (0 to 1)

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + duration); // Duration in seconds
}
