import { motion } from "framer-motion"

const BasicAnimation = () => {
    return (
        <motion.div
         className="bg-yellow-200 rounded w-40 h-40"
         animate={{
            // scale: [1, 2, 2, 3, 3, 4, 4, 3, 3, 2, 2, 1],
            rotate: [0, 360, 360, 0],
            // borderRadius: ['20%', '20%', '50%', '50%', '20%'],
         }}
         transition={{ duration: 5, ease:"easeIn", repeat: Infinity}}
        >

        </motion.div>
    )
}

export default BasicAnimation