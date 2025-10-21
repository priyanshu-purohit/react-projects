import { useContext } from "react";
import { Context } from "./Theme"

const Card = () => {

    const context2 = useContext(Context);


    if (!context2) {
        throw new Error("MyContext must be used within a MyContext.Provider");
    }

    const { color, toggleColor } = context2;


    return (

        <div className={` min-h-screen bg-gray-100 flex flex-col items-center pt-20 ${color === 'light' ? 'bg-white' : 'bg-teal-900'}`}
        >

            <div className="w-64 h-32 bg-blue-500 text-white flex items-center justify-center rounded shadow-lg mb-4">
                Centered content
            </div>


            <button
                type="button"
                className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                onClick={toggleColor}
            >
                Click Me
            </button>
        </div>


    )
}

export default Card