import { useState } from "react";

export const Fibanocci = () => {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(1);
  const [series, setSeries] = useState([0, 1]);

  const generateNext = () => {
    const next = num1 + num2;
    setNum1(num2);
    setNum2(next);
    setSeries([...series, next]);
  };

  
 

  return (
    <>
      <div className="bg-linear-to-r from-amber-400 to-orange-500 p-3 flex flex-col justify-center items-center gap-2 rounded-lg shadow-lg border-2 border-white/30">
        <h2 className="text-xl font-bold text-white drop-shadow-md">Fibonacci Series</h2>
        <p className="text-white font-semibold bg-black/30 p-2 rounded-lg backdrop-blur-sm">{series.join(", ")}</p>
        <button
          className="bg-linear-to-r from-gray-900 to-black text-white w-30 flex justify-center items-center p-2 rounded-lg hover:from-gray-800 hover:to-black transition-all duration-300 shadow-md font-semibold"
          onClick={generateNext}
        >
          Next
        </button>
      </div>

      
    </>
  );
};

export default Fibanocci;