import { motion } from "framer-motion"

const BouncingBall = () => {
    return (
        <div className="flex space-x-4">
            

            {
                [...Array(3)].map((_, index) => (
                    <motion.div 
                    animate={{
                        y: [0, -15, 0],
                    }}

                    transition={{
                        duration: 1,
                        repeat: Infinity,
                        repeatDelay: index * 0.1,
                    }}
                    className="bg-teal-500 rounded-full w-4 h-4"
                    />
                ))
            }


        </div>
    )
}

export default BouncingBall