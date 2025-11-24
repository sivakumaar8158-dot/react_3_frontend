import { useState } from "react";
import rose from '../assets/images/rose1.jpg'
import rose1 from '../assets/images/rose2.jpg'

export const State = () => {
    const [image, setImage] = useState(true);

    const UpdateTheImage = () => {
        setImage(!image);
    };

    const [button, setButton] = useState(true)
    const ButtonUpdate = () => {
        setButton(!button)
    }
    const style = {
        backgroundColor: button ? "pink" : "black",
        color: button ? "black" : "white"
    }

    const [text, setText] = useState(true)
    const UpdateTheText = () => {
        setText(!text)
    }

    const [box, setBox] = useState(true)
    const ChangeShape = () => {
        setBox(!box)
    }

    return (
        <>
             
            <div className="bg-linear-to-r from-purple-600 via-pink-600 to-rose-600 p-4 flex justify-center items-center flex-col gap-4 m-3 rounded-2xl shadow-2xl border-2 border-white/30">
                <h2 className="text-2xl font-bold text-white drop-shadow-md">Image Magic</h2>
                <div className="flex justify-center items-center">
                    <img src={image ? rose : rose1} alt="" className="rounded-xl shadow-2xl border-4 border-white/40 transition-transform duration-300 hover:scale-105" />
                </div>
                <button className="bg-linear-to-r from-cyan-500 to-blue-600 p-3 text-white font-bold rounded-xl w-52 hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 hover:scale-105 shadow-lg" onClick={UpdateTheImage}>
                    {image ? " Change Image" : " Image Changed!"}
                </button>
            </div>

            
            <div className="bg-linear-to-r from-emerald-500 via-cyan-600 to-blue-600 p-4 flex flex-col gap-3 rounded-2xl shadow-2xl m-3 border-2 border-white/30">
                <h2 className="flex justify-center items-center text-2xl font-bold text-white drop-shadow-md">Power Switch</h2>
                <div className="flex flex-col justify-center items-center gap-3">
                    <p className="text-white/95 font-semibold">Toggle the magic button</p>
                    <button className="w-48 p-3 rounded-xl font-bold text-lg hover:scale-110 transition-all duration-300 shadow-2xl border-2 border-white/40" style={style} onClick={ButtonUpdate}>
                        {button ? "ON" : "OFF"}
                    </button>
                </div>
            </div>

             
            <div className="bg-linear-to-r from-orange-500 via-red-600 to-pink-600 m-3 p-4 flex flex-col justify-center items-center gap-4 rounded-2xl shadow-2xl border-2 border-white/30">
                <h2 className="text-2xl font-bold text-white drop-shadow-md">Name Transformer</h2>
                {text ? <div>
                    <p className="text-white text-xl font-semibold bg-black/40 p-3 rounded-lg backdrop-blur-sm">The name is Sivakumar</p>
                </div> : <div>
                    <p className="text-white text-xl font-semibold bg-black/40 p-3 rounded-lg backdrop-blur-sm">The changed name is Siva</p>
                </div>}
                <button className="bg-linear-to-r from-yellow-500 to-orange-600 p-3 text-white font-bold w-48 rounded-xl hover:from-yellow-600 hover:to-orange-700 transition-all duration-300 hover:scale-105 shadow-lg" onClick={UpdateTheText}>
                     Transform Text
                </button>
            </div>

             
            {box ? 
                <div className="bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 p-4 gap-4 flex flex-col justify-center items-center rounded-2xl shadow-2xl m-3 border-2 border-white/30">
                    <h2 className="text-2xl font-bold text-white drop-shadow-md">Shape Shifter</h2>
                    <div>
                        <p className="bg-linear-to-r from-gray-900 to-black text-white w-48 h-32 flex justify-center items-center rounded-2xl shadow-2xl border-2 border-white/30 text-lg font-bold transition-transform hover:rotate-2">
                             BOX
                        </p>
                    </div>
                    <button className="bg-linear-to-r from-emerald-500 to-green-600 p-3 text-white font-bold w-48 rounded-xl hover:from-emerald-600 hover:to-green-700 transition-all duration-300 hover:scale-105 shadow-lg" onClick={ChangeShape}>
                         Transform Shape
                    </button>
                </div> : 
                <div className="bg-linear-to-r from-rose-600 via-red-600 to-orange-600 p-4 gap-4 flex flex-col justify-center items-center rounded-2xl shadow-2xl m-3 border-2 border-white/30">
                    <h2 className="text-white text-2xl font-bold drop-shadow-md">Shape Shifter</h2>
                    <div>
                        <p className="bg-linear-to-r from-white to-gray-200 text-black w-48 h-48 flex justify-center items-center rounded-full shadow-2xl border-2 border-white/40 text-lg font-bold transition-transform hover:rotate-2">
                             ROUND
                        </p>
                    </div>
                    <button className="bg-linear-to-r from-cyan-500 to-blue-600 p-3 text-white font-bold w-48 rounded-xl hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 hover:scale-105 shadow-lg" onClick={ChangeShape}>
                         Transform Back
                    </button>
                </div>
            }
        </>
    );
};

export default State;