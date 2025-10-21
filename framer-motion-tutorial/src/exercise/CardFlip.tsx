import { motion } from "framer-motion"


const cardVariants = {
    initial: { rotateX: 0, rotateY: 0 },
    visible: { rotateX : 180, rotateY: 180 },
}


const CardFlip = () => {
  return (
    <div className='w-screen h-[130rem] bg-gray-800 flex items-center 
    justify-center'>

        <motion.div
        variants={cardVariants}
        initial="initial"
        whileInView="visible"
        transition={{ duration: 5 }}
        className="bg-blue-500 w-50 h-32 rounded flex items-center justify-center text-white text-2xl"
        >
            Front Side
        </motion.div>

    </div>
  )
}

export default CardFlip