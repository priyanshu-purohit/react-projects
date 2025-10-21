import { motion } from "framer-motion"

const PulsingButton = () => {
  return (
    <motion.button
    className="text-white bg-blue-400 p-2 px-4 rounded outline-none"
    animate={{
        scale: [1, 1.3, 1.3, 1],
        backgroundColor: ["#3b82f6", "#60a5fa", "#3b82f6"],
    }}

    transition={{ duration: 2, ease: 'easeOut', repeat: Infinity}}
    >
        Click me
    </motion.button>
  )
}

export default PulsingButton