import { motion, useMotionValue, useMotionValueEvent } from "framer-motion"
import { useState } from "react";


const DraggableBox2 = () => {

    const [position, setPosition] = useState(0);
    const x = useMotionValue(0);

    useMotionValueEvent(x, "change", (latest) => {
        setPosition(latest);
    })

  return (
    <div className='w-screen h-screen bg-gray-800 flex items-center 
    justify-center'>
        <motion.div
        drag
        style={{ x }}
        className="bg-red-500 w-32 h-32 p-2 rounded flex justify-center items-center text-2xl font-semibold break-all"
        >
            {position}
        </motion.div>
    </div>
  )
}

export default DraggableBox2