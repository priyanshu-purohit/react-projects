import { motion } from "framer-motion"

const SequentialBoxes = () => {
  return (
    <div className="flex justify-center items-center h-screen bg-black">

        {
            [...Array(3)].map((_, index) => (
                <motion.div
                className="bg-teal-500 w-20 h-20 m-10"
                key={index}
                animate={{ y: [0,30,-30,0], scale: [1,1.3,1], rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: index * 0.2}}
                />
            ))
        }

    </div>
  )
}

export default SequentialBoxes