import { IoMdArrowBack, IoMdArrowForward } from "react-icons/io"
import { motion } from "framer-motion"
import { useState } from "react"


const Sidebar = () => {

    const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="relative h-screen ">



        <motion.div
        animate={isVisible ? { x: ['-100%', '0%' ] }: { x: ['0%', '-100%' ] } }
        transition={{ duration: 0.3}}
        className="absolute top-0 left-0 w-64 h-screen bg-gray-950 p-4"
        >
            <button>
                <IoMdArrowBack
                onClick={() => setIsVisible(!isVisible)}
                className="absolute top-4 right-4 bg-gray-900 rounded-full h-10 w-10"
                />
            </button>
            <h3 className="font-bold text-4xl inline mb-4 ">Filters</h3>
            <div className="mt-4">
                <h4 className="text-2xl">Category</h4>
                <ul>
                    <li>
                        <label className="inline-flex items-center mt-2">
                            <input 
                            className=""
                            type="checkbox"
                            />
                            <span
                            className="text-white ml-2">
                                Option 1
                            </span>
                        </label>
                    </li>
                    <li>
                        <label className="inline-flex items-center mt-2">
                            <input 
                            className=""
                            type="checkbox"
                            />
                            <span
                            className="text-white ml-2">
                                Option 2
                            </span>
                        </label>
                    </li>
                    <li>
                        <label className="inline-flex items-center mt-2">
                            <input 
                            className=""
                            type="checkbox"
                            />
                            <span
                            className="text-white ml-2">
                                Option 3
                            </span>
                        </label>
                    </li>
                    <li>
                        <label className="inline-flex items-center mt-2">
                            <input 
                            className=""
                            type="checkbox"
                            />
                            <span
                            className="text-white ml-2">
                                Option 4
                            </span>
                        </label>
                    </li>
                    <li>
                        <label className="inline-flex items-center mt-2">
                            <input 
                            className=""
                            type="checkbox"
                            />
                            <span
                            className="text-white ml-2">
                                Option 5
                            </span>
                        </label>
                    </li>
                </ul>
            </div>
            <div className="mt-5">
                <h3 className=" text-2xl font-semibold mb-4">Price Range</h3>
                <input type="range"min={0} max={1000} defaultValue={400} className="w-full"/>
            </div>
            <div className="mt-5">
                <h3 className="font-semibold text-2xl">Ratings</h3>
                <ul>
                    <li>
                        <label className="inline-flex items-center mt-2">
                            <input
                            type="radio"
                            name="rating"
                            value='1'
                            className=""
                            />
                            <span className="ml-5 font-light">1 Star</span>
                        </label>
                    </li>
                    <li>
                        <label className="inline-flex items-center mt-2">
                            <input
                            type="radio"
                            name="rating"
                            value='2'
                            className=""
                            />
                            <span className="ml-5 font-light">2 Star</span>
                        </label>
                    </li>
                    <li>
                        <label className="inline-flex items-center mt-2">
                            <input
                            type="radio"
                            name="rating"
                            value='3'
                            className=""
                            />
                            <span className="ml-5 font-light">3 Star</span>
                        </label>
                    </li>
                    <li>
                        <label className="inline-flex items-center mt-2">
                            <input
                            type="radio"
                            name="rating"
                            value='4'
                            className=""
                            />
                            <span className="ml-5 font-light">4 Star</span>
                        </label>
                    </li>
                    <li>
                        <label className="inline-flex items-center mt-2">
                            <input
                            type="radio"
                            name="rating"
                            value='5'
                            className=""
                            />
                            <span className="ml-5 font-light">5 Star</span>
                        </label>
                    </li>
                </ul>
            </div>




        </motion.div>


            {/* Toggle button */}
            <div className="absolute left-1/2 top-1/2">
                <button
                onClick={() => setIsVisible(!isVisible)}
                className="bg-gray-950 rounded-full w-10 h-10 flex items-center justify-center"
                >
                    {
                        isVisible ? <IoMdArrowBack className="w-6 h-6" /> : <IoMdArrowForward className="w-6 h-6" />
                    }
                </button>
            </div>
    </div>
  )
}

export default Sidebar