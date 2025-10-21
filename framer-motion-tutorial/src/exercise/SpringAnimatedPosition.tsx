import { motion, useMotionValue, useSpring } from "framer-motion"


const SpringAnimatedPosition = () => {

    const x = useMotionValue(0);
    const y = useMotionValue(0);


    // const x = useSpring(0);  //USE USESPRING INSTEAD OF USEMOTION VALUE TO GET A SPRINGY ANIMATION
    // const y = useSpring(0);
    
    const handleMotion = () => {
        x.set(Math.random()*300);
        y.set(Math.random()*300);
    }

  return (
    <div className='w-screen h-screen bg-gray-800 flex items-center 
    justify-center'>
        <motion.div
        style={{ x, y }}
        onClick={handleMotion}
        className="w-32 h-32 bg-blue-400 rounded"
        >

        </motion.div>
    </div>
  )
}

export default SpringAnimatedPosition