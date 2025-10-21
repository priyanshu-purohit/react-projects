import { motion } from "framer-motion"

const ComplexAnimation = () => {
  return (
    <motion.div
    className="bg-purple-500 w-20 h-20"
    animate={{ x: [0, 200, 0], y: [0, 200, 0], rotate: [0, 360, 0], scale: [1, 1.5, 1]}}
    transition={{ duration: 5, repeat: Infinity}}
    />

    
  )
}

export default ComplexAnimation