import { motion } from "framer-motion"

const BouncingBall = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-black">
        <motion.div
        initial={{ y:0 }}
        animate={{ y: [0, -200, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="bg-red-500 w-40 h-40 rounded-full"
        />

        
    </div>
  )
}

export default BouncingBall