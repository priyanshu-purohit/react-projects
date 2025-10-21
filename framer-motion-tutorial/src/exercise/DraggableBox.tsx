import { motion } from "framer-motion"
import { useState } from "react"

const DraggableBox = () => {

    const [rotate, setRotate] = useState(100);

    const handleDrag = (_: any, info: any) => {
        const newRotate = rotate + info.offset.x;
        setRotate(newRotate); 
    };

  return (
    <div className='w-screen h-screen bg-gray-800 flex items-center justify-center'>
        <motion.div
        drag
        onDrag={handleDrag}
        dragConstraints={{
            top: -100,
            bottom: 100,
            left: -100,
            right: 100,
        }}
        style={{ rotate: rotate }}
        className="w-32 h-32 rounded bg-cyan-300"
        />
    </div>
  )
}

export default DraggableBox