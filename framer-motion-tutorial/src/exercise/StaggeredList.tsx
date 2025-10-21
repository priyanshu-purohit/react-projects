import { motion } from "framer-motion"



const childVariant = {
    hidden: { opacity: 0, scale: 0.2 },
    visible: {
        opacity: 1,
        scale: 1,
    },
}


const StaggeredList = () => {
    return (
        <div className='w-screen h-screen bg-gray-800 flex items-center justify-center'>

            <motion.div
                initial='hidden'
                animate='visible'
                variants={{
                    hidden: {},
                    visible: {
                        transition: {staggerChildren: 0.2},
                    },
                }}
            >
                {
                    [...Array(5)].map((_, index) => (
                        <motion.div
                            key={index}
                            variants={childVariant}
                            className="w-32 h-32 bg-cyan-300 mb-2 rounded"
                        />
                    ))
                }
            </motion.div>

        </div>
    )
}

export default StaggeredList