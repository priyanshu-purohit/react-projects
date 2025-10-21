import { motion } from "framer-motion"

const ResponsiveButton = () => {
  return (
    <div className="h-screen flex items-center justify-center">
        <motion.button
        initial={{ scale: 1 }}
        whileHover={{ scale: 0.9 }}
        transition={{ duration: 0.1 }}
        className="bg-blue-500 text-white text-md p-2 px-7 rounded
        sm:px-8 sm:p-3 sm:text-base sm:w-auto
        md:px-9 md:-4 md:text-lg
        hover:bg-blue-600"
        >
            Click
        </motion.button>
    </div>
  )
}

export default ResponsiveButton