import { motion } from "framer-motion"

const parentVariant = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, 
            transition: {
                staggerChildren: 0.2,
            },
     },
};


const childVariant = {
    visible: { opacity: 1, y: 0 },
    hidden: { opacity: 0, y: 20 },
};


const StaggerAnimation = () => {
    return (
        <motion.div
        variants={parentVariant}
        initial='hidden'
        animate='visible'
        >

            {[...Array(5)].map((_, index) => (
                <motion.div
                    variants={childVariant}
                    key={index}
                    className="bg-yellow-300 w-30 h-30 rounded-full mb-2"
                />
            ))}

        </motion.div>
    )
}

export default StaggerAnimation