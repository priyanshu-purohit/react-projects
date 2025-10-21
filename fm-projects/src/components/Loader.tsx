import { motion } from "framer-motion"

const Loader = () => {
  return (
    <div className="flex items-center justify-center h-screen">

      <motion.div
        // initial={{ border: '100%'}}
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
        className="w-32 h-32 border-5 border-blue-400 rounded-full relative"
      >
        <motion.div
          animate={{ rotate: [0, 360], opacity: [1, 0.2, 1] }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          style={{ borderTopColor: 'transparent'}}
          className="absolute inset-0 border-7 border-blue-200 rounded-full "
        >
        </motion.div>
      </motion.div>

    </div>
  )
}

export default Loader